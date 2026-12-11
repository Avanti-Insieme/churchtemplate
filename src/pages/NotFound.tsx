import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main data-screen-label="Not found">
      <section className="pagehero">
        <div className="wrap">
          <h1>We couldn't find <em>that page</em></h1>
          <div className="ph-actions"><Link className="btn" to="/">Back to home <span className="arrow">→</span></Link></div>
        </div>
      </section>
    </main>
  )
}
