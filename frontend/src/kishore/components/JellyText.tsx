const graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

export default function JellyText({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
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
