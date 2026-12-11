import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="header">
      <div className="wrap">
        <Link className="brand" to="/">
          <img src="/assets/logo.png" alt="Lighthouse Gospel Ministry" />
        </Link>
        <nav className={'nav' + (open ? ' open' : '')} id="site-nav">
          <NavLink to="/plan-a-visit">Plan a Visit</NavLink>
          <NavLink to="/watch">Watch</NavLink>
          <NavLink to="/locations">Locations</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/events">Events</NavLink>
          <NavLink className="mobile-only" to="/give">Give</NavLink>
        </nav>
        <div className="cta">
          <Link className="btn btn-ghost btn-sm" to="/give">Give</Link>
          <Link className="btn btn-sm" to="/plan-a-visit">Plan a Visit <span className="arrow">→</span></Link>
          <button type="button" className="menu-btn" aria-label="Menu" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  )
}
