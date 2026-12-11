import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCampus } from '../context/CampusProvider'
import { directionsUrl, useCampuses } from '../campuses'
import PhotoCards from '../components/PhotoCards'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'

export default function CampusPage() {
  const { slug } = useParams()
  const campus = useCampuses().find(c => c.slug === slug)
  const { setCampus } = useCampus()

  useEffect(() => { if (campus) setCampus(campus.slug) }, [campus?.slug])

  if (!campus) return <NotFound />
  const cards = campus.nextSteps ?? []

  return (
    <main data-screen-label={campus.name}>
      <section className="pagehero">
        <div className="wrap campus-hero">
          <div>
            <div className="crumb"><Link to="/">Home</Link><span className="sep">/</span><Link to="/locations">Locations</Link><span className="sep">/</span><span>{campus.name}</span></div>
            <span className="eyebrow">{campus.province}</span>
            <h1>Lighthouse <em>{campus.name}</em></h1>
            <p className="lead">{campus.intro}</p>
            <div className="ph-actions">
              <a className="btn" href={directionsUrl(campus)} target="_blank" rel="noreferrer">Get Directions <span className="arrow">→</span></a>
              {campus.instagram && <a className="btn btn-ghost" href={campus.instagram} target="_blank" rel="noreferrer">Instagram</a>}
            </div>
          </div>
          {campus.image && <img key={campus.slug} className="campus-photo" src={campus.image} alt={`Members of Lighthouse ${campus.name}`} />}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal>
            <div className="visit-aside" style={{ marginTop: 0 }}>
              <div>
                <h2 className="title">When and where we meet</h2>
                <p className="lead">{campus.address}</p>
              </div>
              <div className="times">
                {(campus.services ?? []).map(s => (
                  <div key={s.day + s.time} className="time-row">
                    <span className="day">{s.day}</span><span className="meta">{s.meta}</span><span className="tm">{s.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {cards.length > 0 &&
            <div className="campus-next">
              <span className="eyebrow">Get connected</span>
              <h2 className="title">Your next step in {campus.name}</h2>
              <PhotoCards key={campus.slug} cards={cards} />
            </div>
          }
        </div>
      </section>
    </main>
  )
}
