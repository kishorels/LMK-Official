import { useEffect, useState } from 'react';
import { BriefcaseBusiness } from 'lucide-react';
import { durationLabel, experienceMonths } from '../lib/experience';
import JellyText from './JellyText';

export default function ExperienceCounter({ initialMonths }: { initialMonths: number }) {
  const [months, setMonths] = useState(initialMonths);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function update() {
      clearTimeout(timer);
      const now = new Date();
      setMonths(experienceMonths(now));
      // Midnight in India falls on a UTC half-hour boundary.
      const halfHour = 30 * 60 * 1000;
      timer = setTimeout(update, halfHour - (now.getTime() % halfHour));
    }
    update();
    document.addEventListener('visibilitychange', update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, [initialMonths]);
  return (
    <a className="hero-experience" href="#experience">
      <BriefcaseBusiness size={15} aria-hidden="true" />
      <JellyText>Experience</JellyText>
      <strong>
        <JellyText>{durationLabel(months)}</JellyText>
      </strong>
    </a>
  );
}
