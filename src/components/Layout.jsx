import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import CampusBar from './CampusBar'
import Header from './Header.jsx'
import Footer from './Footer'

export default function Layout() {
  const { pathname, hash } = useLocation()

  // React Router keeps the old scroll position on navigation and ignores #anchors.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <>
      <CampusBar />
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
