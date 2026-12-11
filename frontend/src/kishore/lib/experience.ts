import { experience } from './content';

const indiaMonth = new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Kolkata',
  month: 'numeric',
  year: 'numeric',
});
const timelineMonth = new Intl.DateTimeFormat('en', {
  timeZone: 'UTC',
  month: 'long',
  year: 'numeric',
});

function monthIndex(isoMonth: string) {
  const [year, month] = isoMonth.split('-').map(Number);
  return year * 12 + month - 1;
}

export function monthLabel(isoMonth: string) {
  return timelineMonth.format(new Date(isoMonth + '-01T00:00:00Z'));
}

export function experienceMonths(now: Date) {
  const parts = indiaMonth.formatToParts(now);
  const year = Number(parts.find((part) => part.type === 'year')!.value);
  const month = Number(parts.find((part) => part.type === 'month')!.value);
  const current = year * 12 + month - 1;
  return experience.reduce((total, job) => {
    const end = job.endMonth ? Math.min(current, monthIndex(job.endMonth)) : current;
    return total + Math.max(0, end - monthIndex(job.startMonth));
  }, 0);
}

export function durationLabel(totalMonths: number) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  return [
    years && `${years} year${years === 1 ? '' : 's'}`,
    (months || !years) && `${months} month${months === 1 ? '' : 's'}`,
  ]
    .filter(Boolean)
    .join(' ');
}
