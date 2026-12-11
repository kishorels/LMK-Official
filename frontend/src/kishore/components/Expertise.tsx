import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { expertise } from '../lib/content';
import { Label, Wave } from './Shared';
import JellyText from './JellyText';
gsap.registerPlugin(ScrollTrigger);
export default function Expertise() {
  const section = useRef<HTMLElement>(null),
    track = useRef<HTMLDivElement>(null),
    svg = useRef<SVGSVGElement>(null),
    stem = useRef<SVGPathElement>(null),
    mask = useRef<SVGPathElement>(null);
  useLayoutEffect(() => {
    const area = track.current!,
      rows = Array.from(area.querySelectorAll<HTMLElement>('.journey-row'));
    const intro = section.current!.querySelector<HTMLElement>('.journey-intro')!;
    const measure = () => {
      area.style.setProperty('--intro-clearance', intro.offsetHeight + 20 + 'px');
      const width = area.clientWidth,
        height = area.clientHeight;
      const points = rows.map((row, i) => {
        const card = row.firstElementChild as HTMLElement;
        return {
          x: card.offsetLeft + card.offsetWidth * (i % 2 ? 0.82 : 0.18),
          y: row.offsetTop + card.offsetHeight * 0.5,
        };
      });
      let prior = { x: width * 0.46, y: 0 };
      let d = 'M ' + prior.x + ' 0';
      [...points, { x: width * 0.48, y: height }].forEach((point, i) => {
        const gap = point.y - prior.y,
          direction = i % 2 ? -1 : 1;
        const outgoing = Math.max(12, Math.min(width - 12, prior.x + width * 0.21 * direction));
        const incoming = Math.max(12, Math.min(width - 12, point.x - width * 0.21 * direction));
        d +=
          ' C ' +
          outgoing +
          ' ' +
          (prior.y + gap * 0.6) +
          ' ' +
          incoming +
          ' ' +
          (prior.y + gap * 0.4) +
          ' ' +
          point.x +
          ' ' +
          point.y;
        prior = point;
      });
      svg.current?.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
      stem.current?.setAttribute('d', d);
      mask.current?.setAttribute('d', d);
    };
    measure();
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        mask.current,
        { attr: { 'stroke-dashoffset': 1 } },
        {
          attr: { 'stroke-dashoffset': 0 },
          ease: 'none',
          scrollTrigger: { trigger: area, start: 'top 86%', end: 'bottom 68%', scrub: 0.15 },
        },
      );
      rows.forEach((row, i) =>
        gsap.fromTo(
          row.firstElementChild,
          {
            opacity: 0,
            xPercent: i % 2 ? -6 : 6,
            y: 26,
            scale: 0.95,
            rotation: i % 2 ? -5 : 5,
            rotationY: i % 2 ? -4 : 4,
          },
          {
            opacity: 1,
            xPercent: 0,
            y: 0,
            scale: 1,
            rotation: i % 2 ? -2 : 2,
            rotationY: 0,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 95%',
              end: 'top 70%',
              scrub: 0.15,
              invalidateOnRefresh: true,
            },
          },
        ),
      );
    });
    const resize = new ResizeObserver(() => {
      measure();
      ScrollTrigger.refresh();
    });
    resize.observe(area);
    resize.observe(intro);
    return () => {
      resize.disconnect();
      mm.revert();
    };
  }, []);
  return (
    <section id="expertise" data-nav="expertise" ref={section} className="expertise light">
      <div className="wrap expertise-inner">
        <div className="journey-intro reveal">
          <Label>My Expertise</Label>
          <h2>
            <JellyText>Building</JellyText>
            <br />
            <JellyText>Modern Digital</JellyText>
            <br />
            <JellyText>Solutions with</JellyText>
            <br />
            <em>
              <JellyText>Code &amp; AI.</JellyText>
            </em>
          </h2>
          <p>
            <JellyText>
              Combining full-stack development, artificial intelligence, and modern technologies to
              create scalable and impactful digital experiences.
            </JellyText>
          </p>
        </div>
        <div className="journey" ref={track}>
          <svg ref={svg} className="journey-path" aria-hidden="true">
            <defs>
              <mask
                id="trail-mask"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="100%"
                height="100%"
              >
                <path
                  ref={mask}
                  fill="none"
                  stroke="white"
                  strokeWidth="12"
                  pathLength="1"
                  strokeDasharray="1"
                />
              </mask>
            </defs>
            <path
              ref={stem}
              fill="none"
              stroke="#935456"
              strokeWidth="1.6"
              strokeDasharray="3 7"
              strokeLinecap="round"
              mask="url(#trail-mask)"
            />
          </svg>
          {expertise.map(([title, detail], i) => (
            <article className={'journey-row ' + (i % 2 ? 'left' : 'right')} key={title}>
              <div className="expert-card">
                <div className="expert-copy">
                  <b className="expert-num">
                    <JellyText>{`0${i + 1}`}</JellyText>
                    <i />
                  </b>
                  <h3>
                    <JellyText>{title}</JellyText>
                  </h3>
                  {i === 0 && (
                    <p>
                      <JellyText>{detail}</JellyText>
                    </p>
                  )}
                </div>
                <img
                  src={'/kishore-media/images/expertise-' + (i + 1) + '.webp'}
                  loading="lazy"
                  alt=""
                  width={210}
                  height={210}
                />
              </div>
              {i > 0 && (
                <p className="expert-note reveal">
                  <JellyText>{detail}</JellyText>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
      <Wave fill="#151515" />
    </section>
  );
}
