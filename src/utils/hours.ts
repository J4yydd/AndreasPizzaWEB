import { siteConfig } from '@/config/site';
import type { SiteHours, WeekdayId } from '@/types/site';

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const WEEKDAY_BY_INDEX: WeekdayId[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

export interface ZonedClock {
  weekdayId: WeekdayId;
  minutes: number;
}

export interface EditorialHoursGroup {
  title: string;
  detail: string;
}

export interface OpenStatus {
  open: boolean;
  label: string;
}

export function parseHourMinutes(value: string): number {
  const [hour, minute] = value.split(':').map(Number);
  return (hour ?? 0) * 60 + (minute ?? 0);
}

export function getZonedClock(timeZone: string, now = new Date()): ZonedClock {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(now)
      .map((part) => [part.type, part.value]),
  );

  const weekdayIndex = WEEKDAY_INDEX[parts.weekday ?? ''] ?? 0;

  return {
    weekdayId: WEEKDAY_BY_INDEX[weekdayIndex] ?? 'sunday',
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

export function isOpenAt(
  hours: readonly SiteHours[] = siteConfig.hours,
  timeZone: string = siteConfig.timeZone,
  now = new Date(),
): boolean {
  const clock = getZonedClock(timeZone, now);
  const today = hours.find((entry) => entry.id === clock.weekdayId);

  if (!today || today.closed || !today.opens || !today.closes) {
    return false;
  }

  const opens = parseHourMinutes(today.opens);
  const closes = parseHourMinutes(today.closes);

  return clock.minutes >= opens && clock.minutes < closes;
}

export function getOpenStatus(
  hours: readonly SiteHours[] = siteConfig.hours,
  timeZone: string = siteConfig.timeZone,
  now = new Date(),
): OpenStatus {
  const open = isOpenAt(hours, timeZone, now);
  return {
    open,
    label: open ? 'Abierto ahora' : 'Cerrado',
  };
}

export function formatClockLabel(value: string): string {
  const minutes = parseHourMinutes(value);
  const hour24 = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const period = hour24 >= 12 ? 'p. m.' : 'a. m.';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;

  return `${String(hour12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${period}`;
}

function scheduleKey(day: SiteHours): string {
  if (day.closed || !day.opens || !day.closes) {
    return 'closed';
  }

  return `${day.opens}-${day.closes}`;
}

function rangeTitle(days: readonly SiteHours[], start: number, end: number): string {
  const first = days[start];
  const last = days[end];
  if (!first || !last) {
    return '';
  }

  if (start === end) {
    return first.label;
  }

  return `${first.label} a ${last.label.toLocaleLowerCase(siteConfig.locale)}`;
}

function groupDetail(day: SiteHours): string {
  if (day.closed || !day.opens || !day.closes) {
    return 'Cerrado.';
  }

  return `${formatClockLabel(day.opens)} – ${formatClockLabel(day.closes)}`;
}

/**
 * Agrupa días consecutivos con el mismo horario, uniendo el cierre de semana
 * con el inicio cuando coinciden (p. ej. miércoles a lunes).
 */
export function getEditorialHours(
  hours: readonly SiteHours[] = siteConfig.hours,
): EditorialHoursGroup[] {
  const days = [...hours];
  if (days.length === 0) {
    return [];
  }

  const keys = days.map(scheduleKey);
  const linear: Array<{ start: number; end: number; key: string }> = [];
  let start = 0;

  for (let index = 1; index < keys.length; index += 1) {
    if (keys[index] !== keys[start]) {
      linear.push({ start, end: index - 1, key: keys[start] ?? 'closed' });
      start = index;
    }
  }

  linear.push({ start, end: keys.length - 1, key: keys[start] ?? 'closed' });

  const groups = [...linear];
  const firstGroup = groups[0];
  const lastGroup = groups[groups.length - 1];

  if (groups.length > 1 && firstGroup && lastGroup && firstGroup.key === lastGroup.key) {
    groups.shift();
    groups.pop();
    groups.unshift({
      start: lastGroup.start,
      end: firstGroup.end,
      key: firstGroup.key,
    });
  }

  return groups.map((group) => {
    const sample = days[group.start];
    return {
      title: rangeTitle(days, group.start, group.end),
      detail: sample ? groupDetail(sample) : 'Cerrado.',
    };
  });
}
