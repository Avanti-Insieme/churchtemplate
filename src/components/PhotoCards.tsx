import { ReactNode, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export interface PhotoCard {
  image: string;
  title: string;
  text?: string;
  ctaLabel?: string;
  href: string;
}

function CardLink({ href, children }: { href: string; children: ReactNode }) {
  return href.startsWith('/')
    ? <Link className="pcard" to={href}>{children}</Link>
    : <a className="pcard" href={href} target="_blank" rel="noreferrer">{children}</a>
}

/** A row of photo cards, each tied to one action; arrows appear only when the row overflows. */
export default function PhotoCards({ cards }: { cards: PhotoCard[] }) {
  const row = useRef<HTMLDivElement>(null)
  const [overflows, setOverflows] = useState(false)

  useEffect(() => {
    const el = row.current!
    const measure = () => setOverflows(el.scrollWidth > el.clientWidth + 1)
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    measure()
    return () => observer.disconnect()
  }, [cards.length])

  const move = (direction: number) =>
    row.current!.scrollBy({ left: direction * row.current!.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <div className="pcards">
      <div className="pcards-row" ref={row}>
        {cards.map((card, i) => (
          <Reveal key={card.title} className="pcards-item" delay={i * 90}>
            <CardLink href={card.href || '/'}>
              <img src={card.image} alt="" loading="lazy" />
              <div className="pcard-body">
                <h3>{card.title}</h3>
                {card.text && <p>{card.text}</p>}
                <span className="pcard-cta"><span className="ic">→</span>{card.ctaLabel}</span>
              </div>
            </CardLink>
          </Reveal>
        ))}
      </div>
      {overflows &&
        <div className="pcards-nav">
          <button type="button" aria-label="Previous" onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Next" onClick={() => move(1)}>→</button>
        </div>
      }
    </div>
  )
}
