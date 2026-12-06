import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useWidth } from '../hooks/useSize'
import { categories, skills } from '../data/skills'
import { projectById } from '../data/projects'
import { experience } from '../data/experience'
import { certificates } from '../data/certificates'
import Popover from './Popover'
import { Chip } from './ui'
import { Bar } from './Count'

const rnd = (a, b) => a + Math.random() * (b - a)

// Best-candidate sampling: random, well spread, never overlapping, kept clear of the centre logo.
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

function SkillCard({ s }) {
  const cat = categories.find((c) => c.id === s.cat)
  return (
    <div className="spanel">
      <div className="spanel__head">
        <span className="spanel__logo">{s.logo ? <img src={s.logo} alt="" /> : <b>{s.name.slice(0, 2)}</b>}</span>
        <div><p className="kicker">{cat?.label}</p><h2>{s.name}</h2></div>
      </div>
      {s.pct != null && <Bar pct={s.pct} />}
      <p className="spanel__lead">{s.headline}</p>
      <ul className="ticks">{s.details.map((d) => <li key={d}>{d}</li>)}</ul>
      <div className="chips">
        {s.projects.map((id) => projectById[id] && <Chip key={id} to={`/projects/${id}`} tone="skill">{projectById[id].title}</Chip>)}
        {s.experience.map((id) => { const e = experience.find((x) => x.id === id); return e && <Chip key={id} to="/experience" tone="exp">{e.org}</Chip> })}
        {s.certs.map((n) => { const c = certificates.find((x) => x.id === n); return c && <Chip key={n} to={`/certifications?cert=${n}`} tone="cert">{c.title}</Chip> })}
      </div>
    </div>
  )
}

/** Skill logos / word bubbles floating at random around the logo. */
export default function SkillField({ onPick, activeCat, openId }) {
  const [ref, W] = useWidth()
  const mobile = W > 0 && W < 620
  const D = mobile ? 64 : W < 980 ? 78 : 88
  const centerR = mobile ? 54 : 78
  const n = skills.length
  const H = mobile ? Math.max(700, Math.ceil((n * (D + 30) * (D + 30) * 2.2) / Math.max(W, 320))) : W < 980 ? 700 : 640
  const seed = useRef(Math.random())
  const pts = useMemo(() => (W ? layoutBubbles(n, W, H, D / 2 + 9, centerR) : []), [W, H, D, centerR, n, seed.current])
  const openIdx = skills.findIndex((s) => s.id === openId)
  const open = openIdx >= 0 && pts[openIdx] ? { s: skills[openIdx], p: pts[openIdx] } : null

  return (
    <div className="fieldwrap" ref={ref} style={{ minHeight: open ? Math.max(H, open.p.y + 640) : H }}>
      <div className="field" style={{ height: H }}>
        <svg className="field__rings" width="100%" height="100%" aria-hidden="true">
          {[1.45, 2.3, 3.3].map((k) => <circle key={k} cx="50%" cy="50%" r={centerR * k} />)}
        </svg>
        <Link to="/about" className="field__core" style={{ width: centerR * 2, height: centerR * 2 }} aria-label="About Sathick A.S">
          <img src="/favicon.png" alt="Sathick A.S logo" />
        </Link>
        {pts.map((p, i) => {
          const s = skills[i]
          const dim = activeCat && activeCat !== s.cat
          return (
            <motion.button
              key={s.id}
              type="button"
              className={`bubble ${s.logo ? '' : 'bubble--word'} ${dim ? 'is-dim' : ''} ${openId === s.id ? 'is-active' : ''}`}
              style={{ left: p.x - D / 2, top: p.y - D / 2, width: D, height: D, '--dur': `${rnd(5.5, 9.5)}s`, '--delay': `${-rnd(0, 8)}s`, '--dx': `${rnd(-7, 7)}px`, '--dy': `${rnd(5, 11)}px` }}
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.05, type: 'spring', stiffness: 200, damping: 16 }}
              onClick={() => onPick(openId === s.id ? null : s.id)}
              aria-label={s.name}
            >
              <span className="bubble__disc">
                {s.logo ? <img src={s.logo} alt="" draggable="false" /> : <span className="bubble__word">{s.name}</span>}
              </span>
              {s.logo && <span className="bubble__name">{s.name}</span>}
            </motion.button>
          )
        })}
      </div>
      <AnimatePresence>
      {open && (
        <Popover key={open.s.id} rect={{ x: open.p.x - D / 2, y: open.p.y - D / 2, w: D, h: D }} width={W} onClose={() => onPick(null)} label={open.s.name}>
          <SkillCard s={open.s} />
        </Popover>
      )}
      </AnimatePresence>
    </div>
  )
}
