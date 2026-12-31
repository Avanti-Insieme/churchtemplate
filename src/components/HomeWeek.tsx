import { Link } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataProvider'
import { useCampuses, useSelectedCampus } from '../campuses'
import { EventEntry, addDays, forCampus, occurrences, today } from '../calendar'
import EventList from './EventList'
import Reveal from './Reveal'

/** The next three gatherings in the coming week at the visitor's campus. */
export default function HomeWeek() {
  const events = (useSiteData().events.items ?? []) as EventEntry[]
  const campuses = useCampuses()
  const campus = useSelectedCampus()
  if (!campus) return null
  const next = forCampus(occurrences(events, campuses, today(), addDays(today(), 6)), campus.slug).slice(0, 3)
  if (!next.length) return null

  return (
    <section className="section home-week">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">{campus.name}</span>
          <div className="cal-head">
            <h2 className="title">This week</h2>
            <Link className="btn btn-ghost btn-sm" to="/events">Full calendar <span className="arrow">→</span></Link>
          </div>
          <EventList items={next} campuses={campuses} />
        </Reveal>
      </div>
    </section>
  )
}
