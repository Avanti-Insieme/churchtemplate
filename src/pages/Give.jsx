import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataProvider'

export default function Give() {
  const data = useSiteData().give
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.etransferEmail)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked: the address is still shown on the card */ }
  }

  return (
    <main data-screen-label="Give">
      <section className="pagehero">
        <div className="wrap">
          <div className="crumb"><Link to="/">Home</Link><span className="sep">/</span><span>Give</span></div>
          <span className="eyebrow">{data.pageHero.eyebrow}</span>
          <h1 dangerouslySetInnerHTML={{ __html: data.pageHero.h1 }}></h1>
          <p className="lead">{data.pageHero.leadParagraph}</p>
        </div>
      </section>

      <section className="section visit">
        <div className="wrap">
          <div className="sec-head">
            <div className="left">
              <span className="eyebrow">Ways to give</span>
              <h2 className="title">Choose what works for you</h2>
            </div>
          </div>
          <div className="steps">
            {data.onlineUrl &&
              <div className="step">
                <div className="num">♥</div>
                <h3>Give online</h3>
                <p>The fastest way to give, from any device.</p>
                <a className="btn btn-sm" href={data.onlineUrl} target="_blank" rel="noreferrer" style={{ marginTop: '16px' }}>Give Online <span className="arrow">→</span></a>
              </div>
            }
            {data.etransferEmail &&
              <div className="step">
                <div className="num">$</div>
                <h3>Interac e-Transfer</h3>
                <p>Send your gift to <strong>{data.etransferEmail}</strong>.</p>
                <button type="button" className="btn btn-sm btn-ghost" onClick={copyEmail} style={{ marginTop: '16px' }}>{copied ? 'Copied ✓' : 'Copy email'}</button>
              </div>
            }
            <div className="step">
              <div className="num">✦</div>
              <h3>In person</h3>
              <p>{data.inPerson}</p>
              <Link className="btn btn-sm btn-ghost" to="/locations" style={{ marginTop: '16px' }}>Find a campus <span className="arrow">→</span></Link>
            </div>
            {data.email &&
              <div className="step">
                <div className="num">✉</div>
                <h3>Questions about giving</h3>
                <p>{data.email}</p>
                <a className="btn btn-sm btn-ghost" href={`mailto:${data.email}`} style={{ marginTop: '16px' }}>Email us <span className="arrow">→</span></a>
              </div>
            }
          </div>
        </div>
      </section>
    </main>
  )
}
