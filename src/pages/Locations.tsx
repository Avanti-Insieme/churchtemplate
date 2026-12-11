import { Link } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataProvider'
import { useCampuses } from '../campuses';
import PhotoCards from '../components/PhotoCards';

export default function Locations() {
  const { pageHero: hero, onlineMessage: online } = useSiteData().locations
  const campuses = useCampuses()

  return (
    <main data-screen-label="Locations">
      <section className="pagehero">
        <div className="wrap">
          <div className="crumb"><Link to="/">Home</Link><span className="sep">/</span><span>Locations</span></div>
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 dangerouslySetInnerHTML={{ __html: hero.h1 }}></h1>
          <p className="lead">{hero.leadParagraph}</p>
        </div>
      </section>

      <section className="section locations">
        <div className="wrap">
          <PhotoCards cards={campuses.map(campus => ({
            image: campus.image ?? '',
            title: campus.name,
            text: [campus.address, ...(campus.services ?? []).map(s => `${s.day}s ${s.time}`)].join(' · '),
            ctaLabel: 'Visit campus page',
            href: `/locations/${campus.slug}`,
          }))} />

          {online &&
            <div className="visit-aside" style={{ marginTop: '42px' }}>
              <div>
                <h2 className="title">{online.title}</h2>
                <p className="lead">{online.leadParagraph}</p>
              </div>
              <div>
                <Link className="btn btn-light" to="/watch">Watch Online <span className="arrow">→</span></Link>
              </div>
            </div>
          }
        </div>
      </section>
    </main>
  )
}
