import { Link } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataProvider'

export default function Watch() {
  const data = useSiteData().watch
  const channel = `https://www.youtube.com/channel/${data.channelId}`
  // A channel's uploads playlist has its ID with the "UC" prefix swapped for "UU".
  const uploads = `https://www.youtube-nocookie.com/embed/videoseries?list=UU${data.channelId.slice(2)}`

  return (
    <main data-screen-label="Watch">
      <section className="pagehero">
        <div className="wrap">
          <div className="crumb"><Link to="/">Home</Link><span className="sep">/</span><span>Watch</span></div>
          <span className="eyebrow">{data.pageHero.eyebrow}</span>
          <h1 dangerouslySetInnerHTML={{ __html: data.pageHero.h1 }}></h1>
          <p className="lead">{data.pageHero.leadParagraph}</p>
          <div className="ph-actions">
            <a className="btn" href={`${channel}/live`} target="_blank" rel="noreferrer">Watch Live <span className="arrow">→</span></a>
          </div>
        </div>
      </section>

      <section className="section watch">
        <div className="wrap">
          <div className="sec-head">
            <div className="left">
              <span className="eyebrow">Now playing</span>
              <h2 className="title">Recent messages</h2>
            </div>
            <a className="btn btn-light" href={channel} target="_blank" rel="noreferrer">All messages <span className="arrow">→</span></a>
          </div>
          <iframe className="video" src={uploads} title="Recent messages" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen></iframe>
        </div>
      </section>
    </main>
  )
}
