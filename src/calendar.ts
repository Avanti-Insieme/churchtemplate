import type { Campus } from './campuses'

/** A row in one of the editor's lists of dates. */
export type DateEntry = { date?: string | null } | null

/** An event as entered in the editor. Dates are ISO strings of which only the calendar day matters. */
export interface EventEntry {
  title?: string;
  campus?: string;
  date?: string;
  endDate?: string;
  time?: string;
  repeat?: string;
  repeatUntil?: string;
  skipDates?: DateEntry[];
  location?: string;
  description?: string;
  image?: string;
  link?: string;
}

/** One entry on the calendar; `start` and `end` are YYYY-MM-DD and differ only for multi-day events. */
export interface Occurrence {
  key: string;
  start: string;
  end: string;
  title: string;
  campus: string;
  time?: string;
  location?: string;
  description?: string;
  image?: string;
  link?: string;
  weekly?: boolean;
}

export const ALL = 'all'
const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']

const day = (value?: string | null) => (value ?? '').slice(0, 10)
const toDate = (d: string) => new Date(`${d}T00:00:00Z`)
export const addDays = (d: string, n: number) => new Date(toDate(d).getTime() + n * 86400000).toISOString().slice(0, 10)
export const weekday = (d: string) => toDate(d).getUTCDay()
export const today = () => new Date().toLocaleDateString('en-CA')
export const formatDay = (d: string, options: Intl.DateTimeFormatOptions) =>
  toDate(d).toLocaleDateString('en-CA', { ...options, timeZone: 'UTC' })

/** Minutes after midnight for text such as "6:00 PM" or "18:00"; undefined when it is not a time. */
export function parseTime(time?: string): number | undefined {
  const match = /^\s*(\d{1,2})(?::(\d{2}))?\s*([ap])?\.?m?\.?/i.exec(time ?? '')
  if (!match) return undefined
  const [, h, m, half] = match
  const hour = half ? (Number(h) % 12) + (half.toLowerCase() === 'p' ? 12 : 0) : Number(h)
  return hour < 24 ? hour * 60 + Number(m ?? 0) : undefined
}

// A monthly event keeps its place in the month, e.g. "first Friday".
const nth = (d: string) => Math.ceil(toDate(d).getUTCDate() / 7)

/** Every weekly service and event that touches the days from `from` to `to`, in date and time order. */
export function occurrences(events: EventEntry[], campuses: Campus[], from: string, to: string): Occurrence[] {
  const found: Occurrence[] = []

  for (const campus of campuses) {
    const cancelled = new Set((campus.cancelledDates ?? []).map(c => day(c?.date)))
    for (let d = from; d <= to; d = addDays(d, 1)) {
      if (cancelled.has(d)) continue
      for (const s of campus.services ?? []) {
        if (s.day?.trim().slice(0, 3).toLowerCase() !== WEEKDAYS[weekday(d)]) continue
        found.push({
          key: `${campus.slug}-${d}-${s.time}`, start: d, end: d, title: s.meta || 'Gathering',
          campus: campus.slug, time: s.time, location: campus.address, weekly: true,
        })
      }
    }
  }

  events.forEach((e, index) => {
    const first = day(e.date)
    if (!first || !e.title) return
    const skipped = new Set((e.skipDates ?? []).map(s => day(s?.date)))
    const add = (start: string, end: string) => {
      if (start > to || end < from || skipped.has(start)) return
      found.push({
        key: `event-${index}-${start}`, start, end, title: e.title!, campus: e.campus || ALL,
        time: e.time, location: e.location, description: e.description, image: e.image, link: e.link,
      })
    }

    if (e.repeat !== 'weekly' && e.repeat !== 'monthly') {
      const last = day(e.endDate)
      add(first, last > first ? last : first)
      return
    }
    const until = day(e.repeatUntil)
    const stop = until && until < to ? until : to
    for (let d = first > from ? first : from; d <= stop; d = addDays(d, 1)) {
      if (weekday(d) !== weekday(first)) continue
      if (e.repeat === 'monthly' && nth(d) !== nth(first)) continue
      add(d, d)
    }
  })

  return found.sort((a, b) => a.start.localeCompare(b.start) || (parseTime(a.time) ?? 0) - (parseTime(b.time) ?? 0))
}

/** Events for one campus, keeping those meant for every campus. */
export const forCampus = (list: Occurrence[], campus: string) =>
  campus === ALL ? list : list.filter(o => o.campus === campus || o.campus === ALL)

/** An .ics file for one occurrence; times are left local to wherever the event happens. */
export function toIcs(o: Occurrence): string {
  const stamp = (d: string) => d.replace(/-/g, '')
  const text = (value = '') => value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1')
  const minutes = o.start === o.end ? parseTime(o.time) : undefined
  const clock = (d: string, total: number) => {
    const next = addDays(d, Math.floor(total / 1440))
    const t = total % 1440
    return `${stamp(next)}T${String(Math.floor(t / 60)).padStart(2, '0')}${String(t % 60).padStart(2, '0')}00`
  }
  const when = minutes === undefined
    ? [`DTSTART;VALUE=DATE:${stamp(o.start)}`, `DTEND;VALUE=DATE:${stamp(addDays(o.end, 1))}`]
    : [`DTSTART:${clock(o.start, minutes)}`, `DTEND:${clock(o.start, minutes + 120)}`]
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Lighthouse Gospel Ministry//Events//EN', 'BEGIN:VEVENT',
    `UID:${o.key}@mylighthouseministries.org`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')}`,
    ...when, `SUMMARY:${text(o.title)}`, `LOCATION:${text(o.location)}`, `DESCRIPTION:${text(o.description)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
}
