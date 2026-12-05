import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useWidth } from '../hooks/useSize'
import { skills } from '../data/skills'

const rnd = (a, b) => a + Math.random() * (b - a)

// Mitchell best-candidate sampling: random, well spread, never overlapping, kept clear of the centre logo.
export function layoutBubbles(n, W, H, r, centerR) {
  const pts = []
  const cx = W / 2, cy = H / 2
  const pad = r + 6
  for (let i = 0; i < n; i++) {
    let best = null, bestD = -1
    for (let k = 0; k < 60; k++) {
      const x = rnd(pad, W - pad), y = rnd(pad, H - pad)
      let d = Math.hypot(x - cx, y - cy) - (centerR + r + 16)
      if (d < 0) continue
      for (const p of pts) d = Math.min(d, Math.hypot(x - p.x, y - p.y) - 2 * r)
      if (d > bestD) { bestD = d; best = { x, y } }
    }
    pts.push(best || { x: rnd(pad, W - pad), y: rnd(pad, H - pad) })
  }
  return pts
}

/** Skill logos / word bubbles floating at random around the main S2K logo. */
export default function SkillField({ onPick, activeCat, activeId }) {
  const [ref, W] = useWidth()
  const mobile = W > 0 && W < 620
  const D = mobile ? 64 : W < 980 ? 78 : 88
  const centerR = mobile ? 54 : 78
  const n = skills.length
  const H = mobile ? Math.max(700, Math.ceil((n * (D + 30) * (D + 30) * 2.2) / Math.max(W, 320))) : W < 980 ? 700 : 640
  const seed = useRef(Math.random())
  const pts = useMemo(() => (W ? layoutBubbles(n, W, H, D / 2 + 9, centerR) : []), [W, H, D, centerR, n, seed.current])

  return (
    <div ref={ref} className="field" style={{ height: H }}>
      <svg className="field__rings" width="100%" height="100%" aria-hidden="true">
        {[1.45, 2.3, 3.3].map((k) => <circle key={k} cx="50%" cy="50%" r={centerR * k} />)}
      </svg>
      <Link to="/about" className="field__core" style={{ width: centerR * 2, height: centerR * 2 }} aria-label="About Sathick A.S">
        <img src="/assets/logos/mainlogo.webp" alt="S2K — Sathick A.S logo" />
        <span className="field__corehint">About me</span>
      </Link>

      {pts.map((p, i) => {
        const s = skills[i]
        const dim = activeCat && activeCat !== s.cat
        return (
          <motion.button
            key={s.id}
            type="button"
            className={`bubble ${s.logo ? '' : 'bubble--word'} ${dim ? 'is-dim' : ''} ${activeId === s.id ? 'is-active' : ''}`}
            style={{ left: p.x - D / 2, top: p.y - D / 2, width: D, height: D, '--dur': `${rnd(5.5, 9.5)}s`, '--delay': `${-rnd(0, 8)}s`, '--dx': `${rnd(-7, 7)}px`, '--dy': `${rnd(5, 11)}px` }}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 + i * 0.05, type: 'spring', stiffness: 200, damping: 16 }}
            onClick={() => onPick(s.id)}
            aria-label={`${s.name}${s.pct ? ` ${s.pct}%` : ''} — show details`}
          >
            <span className="bubble__disc">
              {s.logo ? <img src={s.logo} alt="" draggable="false" /> : <span className="bubble__word">{s.name}</span>}
            </span>
            {s.logo && <span className="bubble__name">{s.name}</span>}
            {s.pct != null && <span className="bubble__pct">{s.pct}%</span>}
          </motion.button>
        )
      })}
    </div>
  )
}
