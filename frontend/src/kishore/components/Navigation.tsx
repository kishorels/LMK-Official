import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation } from '../lib/content';
import { Brand } from './Shared';
import JellyText from './JellyText';
export default function Navigation() {
  const [active, setActive] = useState('home'),
    [open, setOpen] = useState(false),
    [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[data-nav]'));
    let frame = 0;
    const update = () => {
      frame = 0;
      const position = Math.min(135, window.innerHeight * 0.24);
      const section = sections.findLast((s) => s.getBoundingClientRect().top <= position);
      setActive(section?.dataset.nav || 'home');
      setScrolled(window.scrollY > 24);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const resize = () => {
      if (window.innerWidth > 950) setOpen(false);
    };
    window.addEventListener('keydown', close);
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('keydown', close);
      window.removeEventListener('resize', resize);
    };
  }, [open]);
  const light = ['expertise', 'achievements'].includes(active);
  return (
    <header
      className={
        'header ' +
        (scrolled ? 'scrolled ' : '') +
        (light ? 'nav-light ' : '') +
        (open ? 'menu-open' : '')
      }
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="nav-inner">
        <Brand />
        <nav id="primary-nav" aria-label="Main navigation" className={open ? 'open' : ''}>
          {navigation.map(([id, name]) => (
            <a
              key={id}
              aria-current={
                active === id || (id === 'experience' && active === 'achievements')
                  ? 'location'
                  : undefined
              }
              href={'#' + id}
              onClick={() => setOpen(false)}
            >
              <JellyText>{name}</JellyText>
            </a>
          ))}
        </nav>
        <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
          <JellyText>Let’s Talk</JellyText> <ArrowUpRight size={16} />
        </a>
        <button

          ref={toggle}
          className="mobile-toggle"
          aria-controls="primary-nav"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
