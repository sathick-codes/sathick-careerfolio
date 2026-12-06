import { Link } from 'react-router-dom'
import { useWidth } from '../hooks/useSize'
import { experience } from '../data/experience'
import { education } from '../data/education'
import { certificates } from '../data/certificates'

const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
export const fmt = (iso) => { const d = new Date(iso + 'T00:00:00'); return `${String(d.getDate()).padStart(2, '0')} ${MON[d.getMonth()]} ${d.getFullYear()}` }
const t = (iso) => new Date(iso + 'T00:00:00').getTime()
const T1 = t('2027-07-01'), T0 = t('2022-05-01')
const PER_YEAR = 360, YEAR = 365.25 * 864e5
const H = ((T1 - T0) / YEAR) * PER_YEAR + 80
const yOf = (iso) => 40 + ((T1 - t(iso)) / (T1 - T0)) * (H - 80)
const curve = (y, cx) => cx + 22 * Math.sin(y / 95)

const spans = [
  { ...education[0], from: '2023-06-01', to: '2027-05-31', courses: certificates.filter((c) => c.type === 'Course') },
  { ...education[1], from: '2022-06-01', to: '2023-03-31', courses: [] },
]

/** One winding line. Experience (start dates only) on the left, education spans on the right. */
export default function Timeline({ onOpen }) {
  const [ref, W] = useWidth()
  const items = experience.filter((e) => e.start).map((e) => ({ e, y: yOf(e.start) })).sort((a, b) => a.y - b.y)
  // keep cards from overlapping while the dot stays at the true date
  let last = -999
  items.forEach((it) => { it.cy = Math.max(it.y - 30, last + 138); last = it.cy })

  if (W && W < 720) {
    return (
      <div ref={ref} className="tlm">
        <ol>
          {items.map(({ e }) => (
            <li key={e.id}>
              <button onClick={(ev) => onOpen(e, ev.currentTarget)}>
                <time>{fmt(e.start)}</time>
                <strong>{e.role}</strong>
                <span>{e.org}</span>
              </button>
            </li>
          ))}
        </ol>
        {spans.map((s) => (
          <div className="tlm__edu" key={s.id}>
            <time>{s.duration}</time>
            <strong>{s.degree}</strong>
            <span>{s.institution}</span>
            <small>{s.detail}</small>
          </div>
        ))}
      </div>
    )
  }

  const cx = W / 2
  const pts = []
  for (let y = 0; y <= H; y += 10) pts.push(`${curve(y, cx).toFixed(1)},${y}`)
  const d = 'M' + pts.join(' L')
  return (
    <div ref={ref} className="tlmap" style={{ height: H }}>
      {W > 0 && (
        <>
          <svg width={W} height={H} aria-hidden="true">
            <defs>
              <linearGradient id="tlg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3fd8ff" /><stop offset="1" stopColor="#3a6bff" /></linearGradient>
            </defs>
            <path d={d} fill="none" stroke="url(#tlg)" strokeWidth="3" strokeLinecap="round" opacity=".85" />
            {items.map(({ e, y, cy }) => (
              <g key={e.id}>
                <line x1={curve(y, cx)} y1={y} x2={cx - 74} y2={cy + 34} stroke="rgba(63,216,255,.35)" strokeDasharray="4 5" />
                <circle cx={curve(y, cx)} cy={y} r="9" fill="#04070f" stroke="#3fd8ff" strokeWidth="3" />
              </g>
            ))}
            {spans.map((s) => (
              <rect key={s.id} x={cx + 50} y={yOf(s.to)} width="5" height={yOf(s.from) - yOf(s.to)} rx="2.5" fill="url(#tlg)" opacity=".9" />
            ))}
          </svg>
          {items.map(({ e, cy }) => (
            <button key={e.id} className="tlcard tlcard--l" style={{ top: cy, width: cx - 90 }} onClick={(ev) => onOpen(e, ev.currentTarget)}>
              <time>{fmt(e.start)}</time>
              <strong>{e.role}</strong>
              <span>{e.org}</span>
            </button>
          ))}
          {spans.map((s) => (
            <div key={s.id} className="tlcard tlcard--r" style={{ top: yOf(s.to) + 6, left: cx + 76, width: cx - 96 }}>
              <time>{s.duration}</time>
              <strong>{s.degree}</strong>
              <span>{s.institution}</span>
              <small>{s.detail}</small>
              {s.courses.length > 0 && (
                <div className="chips">{s.courses.map((c) => <Link key={c.id} className="chip chip--link" to={`/certifications?cert=${c.id}`}>{c.title.split(',')[0]}</Link>)}</div>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  )
}
