import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataProvider'
import { useCampus } from '../context/CampusProvider'
import { useCampuses } from '../campuses'
import { ALL, EventEntry, addDays, formatDay, forCampus, occurrences, today, weekday } from '../calendar'
import EventList from '../components/EventList'

const firstOfMonth = (d: string) => `${d.slice(0, 7)}-01`
const addMonths = (first: string, n: number) => {
  const date = new Date(`${first}T00:00:00Z`)
  date.setUTCMonth(date.getUTCMonth() + n)
  return date.toISOString().slice(0, 10)
}

export default function Events() {
  const data = useSiteData().events;
  const campuses = useCampuses()
  const { campus } = useCampus()
  const [filter, setFilter] = useState(campus || ALL)
  useEffect(() => { if (campus) setFilter(campus) }, [campus])

  const now = today()
  const [month, setMonth] = useState(firstOfMonth(now))
  const [selected, setSelected] = useState('')

  const events = (data.items ?? []) as EventEntry[]
  const between = (from: string, to: string) => forCampus(occurrences(events, campuses, from, to), filter)
  const week = selected ? between(selected, selected) : between(now, addDays(now, 6))
  const lastOfMonth = addDays(addMonths(month, 1), -1)
  const inMonth = between(month, lastOfMonth)
  const days = Array.from({ length: Number(lastOfMonth.slice(8)) }, (_, i) => addDays(month, i))
  const later = between(addDays(now, 7), addDays(now, 90)).filter(o => !o.weekly && o.start > addDays(now, 6))

  return (
    <main data-screen-label="Events">
      <section className="pagehero">
        <div className="wrap">
          <div className="crumb"><Link to="/">Home</Link><span className="sep">/</span><span>Events</span></div>
          <span className="eyebrow">{data.pageHero.eyebrow}</span>
          <h1 dangerouslySetInnerHTML={{ __html: data.pageHero.h1 }}></h1>
          <p className="lead">{data.pageHero.leadParagraph}</p>
        </div>
      </section>

      <section className="section events">
        <div className="wrap cal">
          <div className="cal-filters" role="group" aria-label="Show events for">
            {[{ slug: ALL, name: 'All campuses' }, ...campuses].map(c => (
              <button key={c.slug} type="button" aria-pressed={filter === c.slug} onClick={() => setFilter(c.slug)}>{c.name}</button>
            ))}
          </div>

          <div className="cal-head">
            <h2 className="title">{selected ? formatDay(selected, { weekday: 'long', month: 'long', day: 'numeric' }) : 'This week'}</h2>
            {selected && <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelected('')}>Back to this week</button>}
          </div>
          <div aria-live="polite">
            {week.length
              ? <EventList items={week} campuses={campuses} />
              : <p className="lead">Nothing is scheduled {selected ? 'on this day' : 'this week'}.</p>}
          </div>

          <div className="cal-head">
            <h2 className="title">{formatDay(month, { month: 'long', year: 'numeric' })}</h2>
            <div className="cal-nav">
              <button type="button" aria-label="Previous month" disabled={month <= firstOfMonth(now)} onClick={() => setMonth(addMonths(month, -1))}>←</button>
              <button type="button" aria-label="Next month" onClick={() => setMonth(addMonths(month, 1))}>→</button>
            </div>
          </div>
          <div className="cal-grid">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <span key={d} className="cal-dow">{d}</span>)}
            {Array.from({ length: weekday(month) }, (_, i) => <span key={i} />)}
            {days.map(d => {
              const on = inMonth.filter(o => o.start <= d && o.end >= d)
              return (
                <button key={d} type="button" disabled={!on.length} aria-pressed={selected === d}
                  className={`cal-day ${d === now ? 'today' : ''} ${d < now ? 'past' : ''}`}
                  aria-label={`${formatDay(d, { month: 'long', day: 'numeric' })}: ${on.length ? on.map(o => o.title).join(', ') : 'nothing scheduled'}`}
                  onClick={() => { setSelected(d); document.querySelector('.cal')?.scrollIntoView({ behavior: 'smooth' }) }}>
                  <span>{Number(d.slice(8))}</span>
                  <span className="cal-dots">
                    {on.slice(0, 3).map(o => <i key={o.key} className={o.weekly ? '' : 'special'} />)}
                  </span>
                </button>
              )
            })}
          </div>
          <p className="cal-legend"><i /> Weekly gathering <i className="special" /> Event</p>

          {later.length > 0 &&
            <>
              <div className="cal-head"><h2 className="title">Coming up</h2></div>
              <EventList items={later.slice(0, 8)} campuses={campuses} />
            </>
          }
        </div>
      </section>
    </main>
  )
}
