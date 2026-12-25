import { Link } from 'react-router-dom'
import { useSiteData } from '../context/SiteDataProvider'
import { Section } from '../types';
import PhotoCards, { PhotoCard } from '../components/PhotoCards';
import Reveal from '../components/Reveal';
import MissionWin, { Mission } from '../components/MissionWin';

export default function About() {
  const data = useSiteData().about;
  const body = (data.body ?? []) as Section[];
  const [heart, convictions] = body;
  // TinaCloud returns null, not [], for a list that has no entries yet.
  const cards = (data.nextSteps ?? []) as PhotoCard[];
  const steps = convictions?.steps ?? [];
  const count = (n: number) => String(n).padStart(2, '0');

  return (
    <main data-screen-label="About">
      <section className="who-intro">
        <div className="wrap">
          <span className="eyebrow">{data.pageHero.eyebrow}</span>
          <h1 dangerouslySetInnerHTML={{ __html: data.pageHero.h1 }}></h1>
          <p className="lead">{data.pageHero.leadParagraph}</p>
          <div className="who-actions">
            <a className="btn" href="#beliefs">Our Beliefs <span className="arrow">→</span></a>
            <Link className="btn btn-ghost" to="/plan-a-visit">Plan Your Visit <span className="arrow">→</span></Link>
          </div>
        </div>
      </section>

      {data.mission && <MissionWin mission={data.mission as Mission} />}

      {heart &&
        <section className="section who-heart">
          <div className="wrap split">
            <Reveal>
              <span className="eyebrow">{heart.eyebrow}</span>
              <h2 className="title">{heart.title}</h2>
              <p className="lead">{heart.leadParagraph}</p>
              {(heart.beliefs?.length ?? 0) > 0 &&
                <div className="beliefs">
                  {heart.beliefs!.map(b => <span key={b} className="pill">{b}</span>)}
                </div>
              }
            </Reveal>
            {data.photo && <Reveal delay={150}><img className="split-photo" src={data.photo} alt="The Lighthouse choir together" /></Reveal>}
          </div>
        </section>
      }

      {steps.length > 0 &&
        <section className="section who-values" id="beliefs">
          <div className="wrap">
            <span className="eyebrow">{convictions.eyebrow}</span>
            <h2 className="title">{convictions.title}</h2>
            <ol>
              {steps.map((step, i) =>
                <li key={step.heading}>
                  <Reveal className="value-row" delay={i * 90}>
                    <span className="num">{count(i + 1)} / {count(steps.length)}</span>
                    <h3>{step.heading}</h3>
                    <p>{step.paragraph}</p>
                  </Reveal>
                </li>
              )}
            </ol>
          </div>
        </section>
      }

      {cards.length > 0 &&
        <section className="section who-next">
          <div className="wrap">
            <span className="eyebrow">Wherever you are</span>
            <h2 className="title">Take your next step</h2>
            <PhotoCards cards={cards} />
          </div>
        </section>
      }

      {data.motto &&
        <section className="who-motto">
          <div className="wrap">
            <p>{data.motto}</p>
            <Link className="btn btn-light" to="/plan-a-visit">Plan Your Visit <span className="arrow">→</span></Link>
          </div>
        </section>
      }
    </main>
  )
}
