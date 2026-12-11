import { useSyncExternalStore } from 'react';

const hover = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
function subscribe(update: () => void) {
  hover.addEventListener('change', update);
  return () => hover.removeEventListener('change', update);
}
const hasHover = () => hover.matches;

const graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

export default function JellyText({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const animate = useSyncExternalStore(subscribe, hasHover);
  if (!animate) return <span className={className}>{children}</span>;
  if (!children) return null;

  return (
    <span className={className}>
      {Array.from(graphemes.segment(children), ({ segment, index }) =>
        /\s/u.test(segment) ? (
          segment
        ) : (
          <span key={index} data-jelly-letter={segment}>
            {segment}
            <span aria-hidden="true" data-jelly-glyph={segment} />
          </span>
        ),
      )}
    </span>
  );
}
