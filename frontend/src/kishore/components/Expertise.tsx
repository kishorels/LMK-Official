import { useEffect, useRef } from 'react';
import { expertise } from '../lib/content';
import { Label, Wave } from './Shared';
import JellyText from './JellyText';
export default function Expertise() {
  const section = useRef<HTMLElement>(null),
    track = useRef<HTMLDivElement>(null),
    svg = useRef<SVGSVGElement>(null),
    stem = useRef<SVGPathElement>(null),
    mask = useRef<SVGPathElement>(null);
  useEffect(() => {
    const area = track.current!,
      rows = Array.from(area.querySelectorAll<HTMLElement>('.journey-row'));
    const intro = section.current!.querySelector<HTMLElement>('.journey-intro')!;
    const measure = () => {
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
    const resize = new ResizeObserver(entries => {
      for (const entry of entries) {
        if (entry.target === intro) {
          area.style.setProperty('--intro-clearance', Math.ceil(entry.contentRect.height + 20) + 'px');
        }
      }
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    let frame = 0;
    const nearby = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      nearby.disconnect();
      resize.observe(area);
      resize.observe(intro);
    }, { rootMargin: '400px' });
    nearby.observe(section.current!);
    return () => {
      nearby.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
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
                  srcSet={`/kishore-media/images/expertise-${i + 1}-160.webp 160w, /kishore-media/images/expertise-${i + 1}.webp 420w`}
                  sizes="(max-width: 720px) 76px, 112px"
                  decoding="async"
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
