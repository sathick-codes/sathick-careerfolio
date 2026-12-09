import { useEffect, useRef } from 'react'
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

  const mobileList = (
      <div className="tlv">
        {[...items].reverse().map((e) => {
          const Ic = ICONS[e.icon] || Users
          return (
            <div className="tlv__row" key={e.id}>
              <span className="tlv__dot"><Ic size={18} /></span>
              <button className="tlbox" onClick={(ev) => onOpen(e, ev.currentTarget)}>
                <time>{label(e)}</time><strong>{e.role}</strong><span>{e.org}</span>
              </button>
            </div>
          )
        })}
      </div>
  )

  return <div ref={ref} className="tlroot">{W > 0 && (W < 760 ? mobileList : <WaveMap items={items} xs={xs} W={W} onOpen={onOpen} />)}</div>
}

const H = 460, CY = H / 2, R = 20, GAP = 96, A = 13, K = 0.0085, OMEGA = 0.55

/** Straight axis that waves slowly; each icon, connector and box rides the wave together. */
function WaveMap({ items, xs, W, onOpen }) {
  const path = useRef(null)
  const units = useRef([])
  useEffect(() => {
    if (!W) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf, t0 = performance.now()
    const tick = (now) => {
      const t = reduce ? 0 : (now - t0) / 1000
      const amp = reduce ? 0 : A
      const y = (x) => amp * Math.sin(K * x - OMEGA * t)
      if (path.current) {
        let dd = ''
        for (let x = 0; x <= W; x += 8) dd += `${x ? 'L' : 'M'}${x},${(CY + y(x)).toFixed(2)} `
        path.current.setAttribute('d', dd)
      }
      items.forEach((_, i) => { const el = units.current[i]; if (el) el.style.transform = `translateY(${y(xs[i] * W).toFixed(2)}px)` })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [W, items, xs])

  return (
    <div className="tlmap" style={{ height: H }}>
      {W > 0 && (
        <>
          <svg width={W} height={H} aria-hidden="true">
            <defs><linearGradient id="tlh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a6bff" /><stop offset="1" stopColor="#3fd8ff" /></linearGradient></defs>
            <path ref={path} fill="none" stroke="url(#tlh)" strokeWidth="3" strokeLinecap="round" />
          </svg>
          {items.map((e, i) => {
            const Ic = ICONS[e.icon] || Users
            const px = xs[i] * W, up = i % 2 === 0
            const left = Math.max(4, Math.min(W - 232, px - 114))
            return (
              <div key={e.id} className="tlunit" ref={(n) => (units.current[i] = n)}>
                <span className="tldot" style={{ left: px - R, top: CY - R }}><Ic size={18} /></span>
                <span className="tlstem" style={{ left: px - 0.75, top: up ? CY - GAP : CY + R, height: up ? GAP - R : GAP - R }} />
                <button className="tlbox" style={up ? { left, bottom: H - (CY - GAP) } : { left, top: CY + GAP }} onClick={(ev) => onOpen(e, ev.currentTarget)}>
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
