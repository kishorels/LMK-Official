'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';

// The end of the prepared clip repeats the left turn to close the circle.
const turns = [
  34, 67, 84, 110, 139, 163, 181, 206, 239,
];
const fps = 24;

function gazeFrame(x: number, y: number) {
  const distance = Math.hypot(x, y);
  if (distance < 0.016) return 0;
  const angle = (Math.atan2(y, x) * 180 / Math.PI + 180) % 360;
  const index = Math.floor(angle / 45);
  const start = turns[index];
  const end = turns[index + 1];
  const fraction = angle / 45 - index;
  const frame = start + (end - start) * fraction;
  const reach = Math.min(1, (distance - 0.016) / 0.27);
  // Vary the horizontal turn with distance, keeping a vertical gaze on-axis.
  const horizontal = Math.abs(x) / distance;
  return Math.round(frame - (1 - reach) * horizontal * 0.4 * fps);
}

export default function CursorPortrait({ hero }: { hero: RefObject<HTMLElement | null> }) {
  const surface = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const media = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    const sync = () => setEnabled(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled || !surface.current) return;
    const video = surface.current;
    let target = 0, queued = 0;
    function present() {
      if (!target || video.error || video.readyState < 2 || video.seeking) return;
      if (Math.floor(video.currentTime * fps) !== target) {
        video.currentTime = (target + 0.25) / fps;
      } else {
        video.classList.add('shown');
      }
    }
    function aim(frame: number) {
      target = frame;
      if (!target) video.classList.remove('shown');
      else if (!queued) queued = requestAnimationFrame(() => {
        queued = 0;
        present();
      });
    }
    const reset = () => aim(0);
    function follow(event: PointerEvent) {
      const bounds = hero.current?.getBoundingClientRect();
      const image = video.getBoundingClientRect();
      if (!bounds || !image.width || event.pointerType === 'touch' ||
          event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) {
        reset();
        return;
      }
      const dx = event.clientX - (image.left + image.width * 0.71);
      const dy = event.clientY - (image.top + image.height * 0.31);
      aim(gazeFrame(dx / image.width, dy / image.width));
    }
    const hide = () => video.classList.remove('shown');
    video.addEventListener('loadeddata', present);
    video.addEventListener('seeked', present);
    video.addEventListener('error', hide);
    window.addEventListener('pointermove', follow);
    document.documentElement.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    window.addEventListener('scroll', reset, { passive: true });
    return () => {
      cancelAnimationFrame(queued);
      video.removeEventListener('loadeddata', present);
      video.removeEventListener('seeked', present);
      video.removeEventListener('error', hide);
      window.removeEventListener('pointermove', follow);
      document.documentElement.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      window.removeEventListener('scroll', reset);
    };
  }, [enabled, hero]);

  return enabled ? (
    <video ref={surface} className="cursor-portrait" src="/kishore-media/videos/portrait-gaze.mp4"
      preload="auto" muted playsInline aria-hidden="true" />
  ) : null;
}
