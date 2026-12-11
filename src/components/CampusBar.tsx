import { Link } from 'react-router-dom'
import { useCampus } from '../context/CampusProvider';
import { mainService, useCampuses, useSelectedCampus } from '../campuses';

export default function CampusBar() {
  const campuses = useCampuses()
  const selected = useSelectedCampus()
  const { setCampus } = useCampus()
  const service = mainService(selected)

  return (
    <div className="campusbar">
      <div className="wrap">
        <span className="cb-label">📍 Your campus</span>
        <div className="chips">
          {campuses.map(c => (
            <button
              type="button"
              key={c.slug}
              className={'chip' + (selected?.slug === c.slug ? ' active' : '')}
              onClick={() => setCampus(c.slug)}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="cb-right">
          {service && <span className="cb-time">{service.day}s <b>{service.time}</b></span>}
          <Link className="live" to="/watch"><span className="pulse"></span>Watch Live</Link>
        </div>
      </div>
    </div>
  )
}
