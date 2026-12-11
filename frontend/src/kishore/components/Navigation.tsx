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
    let observer: IntersectionObserver;
    const observeSections = () => {
      observer?.disconnect();
      const edge = Math.min(135, Math.floor(innerHeight * 0.24));
      observer = new IntersectionObserver(entries => {
        const current = entries.find(entry => entry.isIntersecting);
        if (current) setActive((current.target as HTMLElement).dataset.nav || 'home');
      }, { rootMargin: `-${edge}px 0px -${Math.max(0, innerHeight - edge - 1)}px 0px` });
      sections.forEach(section => observer.observe(section));
    };
    const updateHeader = () => setScrolled(window.scrollY > 24);
    observeSections();
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('resize', observeSections);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateHeader);
      window.removeEventListener('resize', observeSections);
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
