import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function Motion() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils
        .toArray<HTMLElement>('.reveal')
        .forEach((el) =>
          gsap.from(el, {
            opacity: 0,
            y: 26,
            scrollTrigger: { trigger: el, start: 'top 99%', end: 'top 78%', scrub: 0.3 },
          }),
        );
      gsap.utils
        .toArray<HTMLElement>('.tech-tools')
        .forEach((el) =>
          gsap.from(el.children, {
            opacity: 0.15,
            y: 9,
            stagger: 0.07,
            scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 78%', scrub: 0.25 },
          }),
        );
      gsap.from('.timeline-stem', {
        scaleY: 0,
        transformOrigin: 'top',
        scrollTrigger: { trigger: '.timeline', start: 'top 85%', end: 'bottom 65%', scrub: 0.3 },
      });
    });
    return () => mm.revert();
  }, []);
  return null;
}
