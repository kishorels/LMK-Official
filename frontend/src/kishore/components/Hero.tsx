import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Check,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { profile } from '../lib/content';
import { SocialLinks } from './Shared';
import ExperienceCounter from './ExperienceCounter';
import CursorPortrait from './CursorPortrait';
import JellyText from './JellyText';

export default function Hero({ initialMonths }: { initialMonths: number }) {
  const section = useRef<HTMLElement>(null),
    video = useRef<HTMLVideoElement>(null);
  const visible = useRef(false),
    finished = useRef(false),
    userPaused = useRef(false),
    blocked = useRef(false);
  const [playing, setPlaying] = useState(false),
    [ended, setEnded] = useState(false),
    [muted, setMuted] = useState(false),
    [mutedPreview, setMutedPreview] = useState(false),
    [started, setStarted] = useState(false),
    [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = video.current!,
      hero = section.current!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let active = true;
    let starting = false;
    const canPlay = () =>
      !finished.current && visible.current && !document.hidden && !userPaused.current;

    function mutePreview() {
      el.muted = true;
      setMuted(true);
      setMutedPreview(true);
    }

    const sync = async () => {
      if (!canPlay()) {
        el.pause();
        return;
      }
      if (starting || !el.paused || blocked.current || (reduced.matches && el.currentTime === 0)) {
        return;
      }
      starting = true;
      try {
        await el.play();
      } catch (error) {
        if (!active || !canPlay() || !(error instanceof DOMException) || error.name !== 'NotAllowedError') {
          return;
        }
        if (el.muted) {
          blocked.current = true;
          return;
        }
        mutePreview();
        try {
          await el.play();
        } catch (fallbackError) {
          if (
            active &&
            fallbackError instanceof DOMException &&
            fallbackError.name === 'NotAllowedError'
          ) {
            blocked.current = true;
          }
        }
      } finally {
        starting = false;
      }
    };
    const rect = hero.getBoundingClientRect();
    const visibleHeight = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
    visible.current = visibleHeight >= rect.height * 0.15;
    sync();
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting && entry.intersectionRatio >= 0.15;
        sync();
      },
      { threshold: [0, 0.15] },
    );
    observer.observe(hero);
    document.addEventListener('visibilitychange', sync);
    return () => {
      active = false;
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      el.pause();
    };
  }, []);
  function playFromGesture(el: HTMLVideoElement) {
    userPaused.current = false;
    blocked.current = false;
    void el.play().catch((err: DOMException) => {
      if (err.name === 'NotAllowedError') blocked.current = true;
      else if (err.name !== 'AbortError') setFailed(true);
    });
  }
  function playWithSound() {
    const el = video.current;
    if (!el || !visible.current || document.hidden || failed) return;
    if (mutedPreview) {
      el.currentTime = 0;
      finished.current = false;
      setEnded(false);
      setMutedPreview(false);
    } else if (finished.current) {
      return;
    }
    el.muted = false;
    setMuted(false);
    playFromGesture(el);
  }
  function togglePlay() {
    const el = video.current;
    if (!el || finished.current || !visible.current || document.hidden) return;
    if (!el.paused) {
      userPaused.current = true;
      el.pause();
    } else if (!started) {
      playWithSound();
    } else {
      playFromGesture(el);
    }
  }
  return (
    <section
      ref={section}
      id="home"
      data-nav="home"
      className="hero"
      onClick={(event) => {
        if (
          (blocked.current || mutedPreview) &&
          event.target instanceof Element &&
          !event.target.closest('button, a')
        )
          playWithSound();
      }}
    >
      <div className="hero-stage">
        <div className="hero-media">
          <div className="hero-screen">
            <video
              ref={video}
              poster="/kishore-media/images/hero-poster.webp"
              preload="auto"
              playsInline
              aria-label="Kishore’s spoken welcome"
              onError={() => setFailed(true)}
              onPlaying={() => {
                if (document.hidden || !visible.current || finished.current || userPaused.current) {
                  video.current?.pause();
                  return;
                }
                setPlaying(true);
                setStarted(true);
              }}
              onPause={() => setPlaying(false)}
              onEnded={() => {
                finished.current = true;
                setEnded(true);
                setPlaying(false);
              }}
            >
              <source media="(max-width: 720px)" src="/kishore-media/videos/welcome-mobile.mp4" type="video/mp4" />
              <source src="/kishore-media/videos/welcome-hd.mp4" type="video/mp4" />
            </video>
            <img
              className={'final-frame ' + (ended ? 'shown' : '')}
              src="/kishore-media/images/hero-final.webp"
              alt=""
              aria-hidden="true"
              fetchPriority="low"
              width="1920"
              height="1080"
            />
            {ended && <CursorPortrait hero={section} />}
          </div>
        </div>
        {mutedPreview && (
          <button className="hero-enable-sound" onClick={playWithSound}>
            <Volume2 size={16} aria-hidden="true" /> Play with sound
          </button>
        )}
        <div className="hero-content wrap">
          <div className="hero-copy">
            <div className="greeting">
              <i />
              <JellyText>Hey there!</JellyText>
              <span className="greeting-star" aria-hidden="true">
                <JellyText>✳</JellyText>
              </span>
            </div>
            <h1>
              <span className="hero-title-line">
                <JellyText>Hi, I’m</JellyText>
              </span>{' '}
              <span className="hero-title-line">
                <JellyText>{profile.name}</JellyText>
                <JellyText className="hero-period">.</JellyText>
              </span>
            </h1>
            <p className="hero-role">
              <JellyText>{profile.role}</JellyText>
            </p>
            <p className="hero-tagline">
              <JellyText>{profile.intro}</JellyText>
            </p>
            <ExperienceCounter initialMonths={initialMonths} />
            <div className="hero-actions">
              <a className="button white" href="#projects">
                <JellyText>Explore My Work</JellyText> <ArrowUpRight size={19} />
              </a>
              <a className="button outline" href="#contact">
                <JellyText>Get in Touch</JellyText> <ArrowRight size={17} />
              </a>
            </div>
            <SocialLinks />
          </div>
        </div>
      </div>
      <div className="hero-rail wrap">
        <a href="#about" className="scroll-cue">
          <span className="scroll-icon">
            <ArrowDown size={16} />
          </span>{' '}
          <JellyText>Scroll to explore</JellyText>
        </a>
        <div className="section-count" aria-label="Section 1 of 8">
          <b>
            <JellyText>01</JellyText>
          </b>
          <i />
          <JellyText>08</JellyText>
        </div>
        <div className="audio-control">
          {ended && mutedPreview ? (
            <button onClick={playWithSound} className="intro-button">
              <Volume2 size={17} /> <JellyText>Play intro with sound</JellyText>
            </button>
          ) : ended ? (
            <span className="audio-state">
              <Check size={17} /> <JellyText>Intro played</JellyText>
            </span>
          ) : failed ? (
            <span className="audio-state">
              <JellyText>Intro unavailable</JellyText>
            </span>
          ) : (
            <>
              <button onClick={togglePlay} className="intro-button">
                {playing ? (
                  <Pause size={15} fill="currentColor" />
                ) : (
                  <Play size={14} fill="currentColor" />
                )}
                <JellyText>
                  {playing ? 'Pause intro' : started ? 'Resume intro' : 'Play intro with sound'}
                </JellyText>
                <AudioLines size={20} />
              </button>
              {started && (
                <button
                  className="mute-button"
                  aria-label={
                    mutedPreview ? 'Play intro with sound' : muted ? 'Unmute intro' : 'Mute intro'
                  }
                  onClick={() => {
                    if (mutedPreview) {
                      playWithSound();
                    } else if (video.current) {
                      video.current.muted = !muted;
                      setMuted(!muted);
                    }
                  }}
                >
                  {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
