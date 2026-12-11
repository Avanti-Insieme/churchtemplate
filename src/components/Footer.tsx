import { Link } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataProvider'
import { mainService, useCampuses, useSelectedCampus } from '../campuses';

interface SocialLink {
  name: string;
  link: string;
  iconClass: string;
}

export default function Footer() {
  const links = ((useSiteData() as any).social ?? []) as SocialLink[]
  const campuses = useCampuses()
  const contactEmail = (useSiteData() as any).contactEmail as string | undefined
  const service = mainService(useSelectedCampus())

  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="cols">
          <div className="f-brand">
            <img src="/assets/logo.png" alt="Lighthouse Gospel Ministry" />
            <p>Raising a spirit-filled generation and kingdom influencers across Canada.</p>
            <div className="social">
              {links.map(link => (
                <a key={link.name} href={link.link} aria-label={link.name} target="_blank" rel="noreferrer">
                  <i className={link.iconClass}></i>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4>Visit</h4>
            <Link to="/plan-a-visit">Plan a Visit</Link>
            <Link to="/locations">Locations</Link>
            <Link to="/plan-a-visit#times">Service Times</Link>
            <Link to="/watch">Watch Online</Link>
          </div>
          <div>
            <h4>Campuses</h4>
            {campuses.map(c => <Link key={c.slug} to={`/locations/${c.slug}`}>{c.name}</Link>)}
          </div>
          <div>
            <h4>Connect</h4>
            <Link to="/about">About Us</Link>
            <Link to="/events">Events</Link>
            <Link to="/give">Give</Link>
            {contactEmail && <a href={`mailto:${contactEmail}`}>Contact</a>}
          </div>
        </div>
        <div className="f-bottom">
          <span>© {new Date().getFullYear()} Lighthouse Gospel Ministry. All rights reserved.</span>
          {service && <span>{service.day}s · {service.time} · In person &amp; online</span>}
        </div>
      </div>
    </footer>
  )
}
