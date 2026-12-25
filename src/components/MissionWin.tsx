import Reveal from './Reveal'

export type Mission = {
  eyebrow?: string
  title?: string
  lines?: { keyword: string; rest: string }[]
  vision?: string
}

/** The mission statement as an acronym: each line's keyword lends its first letter to the big word (WIN). */
export default function MissionWin({ mission }: { mission: Mission }) {
  const lines = mission.lines ?? []
  const word = lines.map(l => l.keyword?.charAt(0) ?? '').join('').toUpperCase()

  return (
    <section className="mission" id="mission">
      <Reveal className="mission-stage" threshold={0.25}>
        <div className="wrap">
          <span className="eyebrow">{mission.eyebrow}</span>
          <h2>{mission.title} <span className="sr-only">{word}</span></h2>
          <ol>
            {lines.map((line, i) =>
              <li key={line.keyword} style={{ '--i': i } as React.CSSProperties}>
                <span className="letter" aria-hidden="true">{line.keyword?.charAt(0)}</span>
                <p>
                  <span className="to">To</span>
                  <strong><b>{line.keyword?.charAt(0)}</b>{line.keyword?.slice(1)}</strong>
                  <span className="rest">{line.rest}</span>
                </p>
              </li>
            )}
          </ol>
          {mission.vision &&
            <div className="vision">
              <span className="eyebrow">Our vision</span>
              <p>{mission.vision}</p>
            </div>
          }
        </div>
      </Reveal>
    </section>
  )
}
