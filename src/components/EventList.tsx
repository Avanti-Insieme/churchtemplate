import { useState } from 'react'
import { ALL, Occurrence, formatDay, toIcs } from '../calendar'
import type { Campus } from '../campuses'

function download(o: Occurrence) {
  const url = URL.createObjectURL(new Blob([toIcs(o)], { type: 'text/calendar' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `${o.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-${o.start}.ics`
  a.click()
  URL.revokeObjectURL(url)
}

/** Rows that open to show an event's details. */
export default function EventList({ items, campuses }: { items: Occurrence[]; campuses: Campus[] }) {
  const [open, setOpen] = useState('')
  const campusName = (slug: string) => slug === ALL ? 'All campuses' : campuses.find(c => c.slug === slug)?.name ?? slug

  return (
    <ul className="cal-list">
      {items.map(o => {
        const shown = open === o.key
        const range = o.end > o.start ? `Until ${formatDay(o.end, { month: 'short', day: 'numeric' })}` : ''
        return (
          <li key={o.key} className={`cal-item ${o.weekly ? '' : 'special'}`}>
            <button type="button" className="cal-row" aria-expanded={shown} onClick={() => setOpen(shown ? '' : o.key)}>
              <span className="cal-date">
                <small>{formatDay(o.start, { weekday: 'short' })}</small>
                <b>{formatDay(o.start, { day: 'numeric' })}</b>
                <small>{formatDay(o.start, { month: 'short' })}</small>
              </span>
              <span className="cal-what">
                <span className="cal-title">{o.title}</span>
                <span className="cal-when">{[o.time, range].filter(Boolean).join(' · ')}</span>
              </span>
              <span className="cal-campus">{campusName(o.campus)}</span>
            </button>
            {shown &&
              <div className="cal-details">
                {o.image && <img src={o.image} alt="" />}
                <div>
                  {o.description && <p>{o.description}</p>}
                  {o.location && <p className="cal-where">{o.location}</p>}
                  <div className="cal-actions">
                    <button type="button" className="btn btn-sm" onClick={() => download(o)}>Add to my calendar</button>
                    {o.link && <a className="btn btn-ghost btn-sm" href={o.link} target="_blank" rel="noreferrer">More details</a>}
                  </div>
                </div>
              </div>
            }
          </li>
        )
      })}
    </ul>
  )
}
