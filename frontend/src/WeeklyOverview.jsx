import { weekLabel } from './utils'

// Shows how many days you trained in each of the last 4 weeks
function WeeklyOverview({ weeks }) {
  if (!weeks || weeks.length === 0) return null

  return (
    <section className="card">
      <h2>Weekly overview</h2>
      <ul className="weekly-list">
        {weeks.map((week, index) => (
          <li key={week.weekStart} className="weekly-row">
            <span className="weekly-label">{weekLabel(index, weeks.length)}</span>
            <div className="weekly-bar" aria-hidden="true">
              <div className="weekly-fill" style={{ width: `${(week.days / 7) * 100}%` }} />
            </div>
            <span className="weekly-count">
              {week.days} {week.days === 1 ? 'day' : 'days'} · {week.exercises}{' '}
              {week.exercises === 1 ? 'exercise' : 'exercises'}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default WeeklyOverview
