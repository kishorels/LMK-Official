import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react';
import { projects } from '../lib/content';
import JellyText from './JellyText';
import { Wave } from './Shared';

type Project = (typeof projects)[number];

function ProjectStatus({ project }: { project: Project }) {
  const details = [project.status, project.privateSource && 'Private repository']
    .filter(Boolean)
    .join(' · ');

  return details ? (
    <p className="project-status">
      <JellyText>{details}</JellyText>
    </p>
  ) : null;
}

function ProjectSourceLink({ project }: { project: Project }) {
  if (!project.sourceUrl) return null;

  return (
    <a className="text-action" href={project.sourceUrl} target="_blank" rel="noreferrer">
      <JellyText>{project.sourceLabel ?? 'Source Code'}</JellyText>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

export default function Projects() {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const showcase = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [nearby, setNearby] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [reduced, setReduced] = useState(false);
  const featured = projects[slide];
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener('change', sync);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    const preload = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        preload.disconnect();
      }
    }, { rootMargin: '400px' });
    preload.observe(showcase.current!);
    observer.observe(showcase.current!);
    return () => {
      preference.removeEventListener('change', sync);
      observer.disconnect();
      preload.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!visible || paused || reduced || dialogOpen) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setSlide(value => (value + 1) % projects.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [visible, paused, reduced, dialogOpen, slide]);
  function details(i: number) {
    setIndex(i);
    setDialogOpen(true);
    dialog.current?.showModal();
  }
  const selected = projects[index];
  return (
    <section id="projects" data-nav="projects" className="projects">
      <div className="project-showcase" ref={showcase} aria-label="Featured projects carousel">
        <div key={slide} className="project-backdrop" style={nearby ? { backgroundImage: `url("${featured.image}")` } : undefined} />
        <Wave fill="var(--ink)" single />
        <div className="showcase-inner wrap">
          <div className="showcase-copy">
            <h2><JellyText>Selected Projects</JellyText></h2>
            <p className="showcase-intro"><JellyText>Ten highlights from a larger body of work.</JellyText></p>
            <div key={featured.name} className="showcase-description">
              <JellyText className="showcase-category">{featured.category}</JellyText>
              <h3><JellyText>{featured.name}</JellyText></h3>
              <p><JellyText>{featured.description}</JellyText></p>
            </div>
            <button className="showcase-details" onClick={() => details(slide)}>
              <JellyText>Project Details</JellyText><ArrowUpRight size={17}/>
            </button>
          </div>
          <div className="showcase-deck">
            <div className="showcase-cards">
              {projects.map((p, i) => {
                const offset = (i - slide + projects.length) % projects.length;
                const position = offset === projects.length - 1 ? -1 : Math.min(offset, 3);
                return <button key={p.name} data-position={position}
                  className="showcase-card" tabIndex={-1} aria-hidden={offset > 2}
                  aria-label={p.name} onClick={() => offset === 0 ? details(i) : setSlide(i)}>
                  <img src={nearby && position < 3 ? p.image : undefined} alt="" loading="lazy" />
                  <span><small>{String(i + 1).padStart(2, '0')}</small><JellyText>{p.name}</JellyText></span>
                </button>;
              })}
            </div>
            <div className="showcase-controls">
              <button aria-label="Previous project" onClick={() => setSlide((slide + projects.length - 1) % projects.length)}><ArrowLeft/></button>
              {!reduced && <button aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(!paused)}>{paused ? <Play/> : <Pause/>}</button>}
              <button aria-label="Next project" onClick={() => setSlide((slide + 1) % projects.length)}><ArrowRight/></button>
              <span>{String(slide + 1).padStart(2, '0')} / {projects.length} featured</span>
            </div>
          </div>
        </div>
        <Wave fill="var(--deep)" single />
      </div>
      <dialog
        ref={dialog}
        onClose={() => setDialogOpen(false)}
        aria-labelledby="project-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="dialog-content">
          <button
            className="close-dialog"
            onClick={() => dialog.current?.close()}
            aria-label="Close project"
          >
            <X size={20} />
          </button>
          <figure>
            <img
              src={dialogOpen ? selected.image : undefined}
              width="418"
              height="418"
              loading="lazy"
              alt={selected.name + ' concept artwork'}
            />
            <figcaption>
              <JellyText>Concept artwork</JellyText>
            </figcaption>
          </figure>
          <div className="dialog-text">
            <JellyText className="eyebrow">{selected.category}</JellyText>
            <h3 id="project-title">
              <JellyText>{selected.name}</JellyText>
            </h3>
            <p>
              <JellyText>{selected.description}</JellyText>
            </p>
            <ul className="tags" aria-label="Project tags">
              {selected.tags.map(tag => <li key={tag}><JellyText>{tag}</JellyText></li>)}
            </ul>
            <h4>
              <JellyText>Project scope</JellyText>
            </h4>
            <ul>
              {selected.features.map((f) => (
                <li key={f}>
                  <JellyText>{f}</JellyText>
                </li>
              ))}
            </ul>
            <ProjectStatus project={selected} />
            <ProjectSourceLink project={selected} />
          </div>
        </div>
      </dialog>
    </section>
  );
}
