import { Cable, Car, PenTool, Satellite, Users } from 'lucide-react'
import { useWidth } from '../hooks/useSize'
import { experience } from '../data/experience'

const ICONS = { cable: Cable, car: Car, pen: PenTool, satellite: Satellite, users: Users }
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
export const fmt = (iso) => { const d = new Date(iso + 'T00:00:00'); return `${String(d.getDate()).padStart(2, '0')} ${MON[d.getMonth()]} ${d.getFullYear()}` }
const label = (e) => e.startLabel || fmt(e.start)
const months = (a, b) => (new Date(b) - new Date(a)) / (30.4 * 864e5)

/** Experience only: a gently bending line, icon dots at start dates, boxes alternating above and below. */
export default function Timeline({ onOpen }) {
  const [ref, W] = useWidth()
  const items = experience.filter((e) => e.start).sort((a, b) => new Date(a.start) - new Date(b.start))
  // approximate spacing: longer time gap = a little more distance, never too tight
  const raw = [0]
  items.forEach((e, i) => { if (i) raw.push(raw[i - 1] + 0.14 + Math.min(months(items[i - 1].start, e.start), 12) / 12 * 0.08) })
  const total = raw[raw.length - 1] || 1
  const xs = raw.map((r) => 0.1 + (r / total) * 0.8)

  if (W && W < 760) {
    return (
      <div ref={ref} className="tlm">
        <ol>
          {[...items].reverse().map((e) => {
            const Ic = ICONS[e.icon] || Users
            return (
              <li key={e.id}>
                <span className="tlm__ic"><Ic size={15} /></span>
                <button onClick={(ev) => onOpen(e, ev.currentTarget)}>
                  <time>{label(e)}</time><strong>{e.role}</strong><span>{e.org}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    )
  }

  const H = 440, cy = H / 2
  const y = (x) => cy + 9 * Math.sin(x * Math.PI * 3.2)
  const pts = []
  for (let px = 0; px <= W; px += 8) pts.push(`${px},${y(px / W).toFixed(1)}`)
  return (
    <div ref={ref} className="tlmap" style={{ height: H }}>
      {W > 0 && (
        <>
          <svg width={W} height={H} aria-hidden="true">
            <defs><linearGradient id="tlh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a6bff" /><stop offset="1" stopColor="#3fd8ff" /></linearGradient></defs>
            <path d={'M' + pts.join(' L')} fill="none" stroke="url(#tlh)" strokeWidth="3" strokeLinecap="round" />
            {items.map((e, i) => {
              const px = xs[i] * W, py = y(xs[i]), up = i % 2 === 0
              return <line key={e.id} x1={px} y1={py + (up ? -26 : 26)} x2={px} y2={up ? cy - 92 : cy + 92} stroke="rgba(63,216,255,.55)" strokeWidth="1.5" />
            })}
          </svg>
          {items.map((e, i) => {
            const Ic = ICONS[e.icon] || Users
            const px = xs[i] * W, py = y(xs[i]), up = i % 2 === 0
            return (
              <div key={e.id}>
                <span className="tldot" style={{ left: px - 20, top: py - 20 }}><Ic size={18} /></span>
                <button className="tlbox" style={{ left: Math.max(4, Math.min(W - 232, px - 114)), top: up ? cy - 92 - 112 : cy + 92 }} onClick={(ev) => onOpen(e, ev.currentTarget)}>
                  <time>{label(e)}</time><strong>{e.role}</strong><span>{e.org}</span>
                </button>
              </div>
            )
          })}
        </>
      )}
    </div>
  )
}
