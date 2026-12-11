import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataProvider'
import { useCampuses } from '../campuses'

interface ChurchEvent {
  date: string;
  title: string;
  description?: string;
  time?: string;
  location?: string;
  link?: string;
}

// Event dates are calendar days, so read them in UTC to avoid shifting a day west of Greenwich.
const month = (d: Date) => d.toLocaleString('en-CA', { month: 'short', timeZone: 'UTC' })

export default function Events() {
  const data = useSiteData().events;
  const campuses = useCampuses()
  const today = new Date().toLocaleDateString('en-CA')
  const upcoming = ((data.items ?? []) as ChurchEvent[])
    .filter(e => e.date && e.date.slice(0, 10) >= today)
    .sort((a, b) => a.date.localeCompare(b.date))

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
        <div className="wrap">
          {upcoming.length === 0 &&
            <p className="lead">No special events are listed right now. Our weekly gatherings are below.</p>
          }
          <div className="event-list">
            {upcoming.map(e => {
              const d = new Date(e.date)
              return (
                <div className="event" key={e.date + e.title}>
                  <div className="date"><div className="mo">{month(d)}</div><div className="dy">{d.getUTCDate()}</div></div>
                  <div className="ev-body">
                    <h3>{e.title}</h3>
                    <div className="ev-meta">{[e.time, e.location].filter(Boolean).join(' · ')}</div>
                    {e.description && <p className="ev-desc">{e.description}</p>}
                  </div>
                  {e.link && <a className="btn btn-ghost btn-sm ev-cta" href={e.link} target="_blank" rel="noreferrer">Details</a>}
                </div>
              )
            })}
          </div>

          <h2 className="title weekly-title">Every week</h2>
          <div className="loc-grid">
            {campuses.map(c => (
              <div key={c.slug} className="loc-card"><div className="body">
                <span className="region">{c.name}</span>
                {(c.services ?? []).map(s => <p key={s.day + s.time} className="svc">{s.day} · <b>{s.time}</b> {s.meta}</p>)}
                <div className="foot"><Link className="btn btn-ghost btn-sm" to={`/locations/${c.slug}`}>Campus page</Link></div>
              </div></div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
