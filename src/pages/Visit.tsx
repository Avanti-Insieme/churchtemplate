import { Link } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataProvider'
import { mainService, useSelectedCampus } from '../campuses';

export default function Visit() {
  const siteData = useSiteData()
  const data = siteData.visit;
  const campus = useSelectedCampus()
  const service = mainService(campus)

  return (
    <main data-screen-label="Plan a Visit">
      <section className="pagehero">
        <div className="wrap">
          <div className="crumb"><Link to="/">Home</Link><span className="sep">/</span><span>Plan a Visit</span></div>
          <span className="eyebrow">{data.pageHero.eyebrow}</span>
          <h1 dangerouslySetInnerHTML={{ __html: data.pageHero.h1 }}></h1>
          <p className="lead">{data.pageHero.leadParagraph}</p>
          <div className="ph-actions">
            <Link className="btn" to="/locations">Find your campus <span className="arrow">→</span></Link>
            <Link className="btn btn-ghost" to="/watch"><span className="btn-play"><span className="ic">▶</span></span> Watch a service first</Link>
          </div>
        </div>
      </section>

      <section className="section visit">
        <div className="wrap">
          <div className="sec-head">
            <div className="left">
              <span className="eyebrow">How a service flows</span>
              <h2 className="title">Three simple steps</h2>
            </div>
          </div>

          <div className="steps">
            {(data.steps ?? []).map((step, i) => (
              <div key={step.heading} className="step">
                <div className="num">{i + 1}</div>
                <h3>{step.heading}</h3>
                <p>{step.paragraph}</p>
              </div>
            ))}
          </div>

          <div className="visit-aside" id="times">
            <div>
              <h2 className="title">{campus?.name} service times</h2>
              <p className="lead">{campus?.address}. Choose another campus in the bar at the top.</p>
              <Link className="btn btn-light" to="/watch" style={{ marginTop: '6px' }}>Watch Online <span className="arrow">→</span></Link>
            </div>
            <div className="times">
              {(campus?.services ?? []).map(meet => (
                <div key={meet.day + meet.time} className="time-row">
                  <span className="day">{meet.day}</span>
                  <span className="meta">{meet.meta}</span>
                  <span className="tm">{meet.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section locations" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="left">
              <span className="eyebrow">Good to know</span>
              <h2 className="title">Your questions, answered</h2>
            </div>
          </div>
          <div className="loc-grid">
            {(data.faqs ?? []).map(faq => (
              <div key={faq.question} className="loc-card"><div className="body">
                <span className="region">{faq.question}</span>
                <h3>{faq.heading}</h3>
                <p className="addr">{faq.answer}</p>
              </div></div>
            ))}
            {service &&
              <div className="loc-card"><div className="body">
                <span className="region">When to arrive</span>
                <h3>A few minutes early</h3>
                <p className="addr">Arriving 10–15 minutes before {service.time} gives you time to find a seat and get the kids settled.</p>
              </div></div>
            }
          </div>
        </div>
      </section>
    </main>
  )
}
