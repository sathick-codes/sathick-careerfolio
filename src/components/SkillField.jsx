import { useMemo } from 'react'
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

// Random scatter that can never overlap: rectangles (logo + label, or a word pill) keep a clear gap.
function sizeOf(sk, D) {
  if (sk.logo) return { w: Math.max(D, sk.name.length * 6.4 + 10), h: D + 20, disc: D }
  return { w: Math.min(210, Math.max(D + 10, sk.name.length * 8.6 + 36)), h: 46, disc: 0 }
}
export function layoutRects(sizes, W, H, centerR, gap = 16) {
  const cx = W / 2, cy = H / 2, placed = []
  const order = sizes.map((_, i) => i).sort((a, b) => sizes[b].w * sizes[b].h - sizes[a].w * sizes[a].h)
  const res = new Array(sizes.length)
  for (const i of order) {
    const { w, h } = sizes[i]
    let best = null, bestG = -1e9
    for (let k = 0; k < 140; k++) {
      const x = rnd(w / 2 + 6, W - w / 2 - 6), y = rnd(h / 2 + 6, H - h / 2 - 6)
      const nx = Math.max(x - w / 2, Math.min(cx, x + w / 2)), ny = Math.max(y - h / 2, Math.min(cy, y + h / 2))
      if (Math.hypot(nx - cx, ny - cy) < centerR + 18) continue
      let g = 1e9
      for (const q of placed) g = Math.min(g, Math.max(Math.abs(x - q.x) - (w + q.w) / 2, Math.abs(y - q.y) - (h + q.h) / 2))
      if (g > bestG) { bestG = g; best = { x, y } }
    }
    if (!best || bestG < gap) return null
    placed.push({ ...best, w, h }); res[i] = best
  }
  return res
}
export function planField(W, D, centerR, startH) {
  const sizes = skills.map((sk) => sizeOf(sk, D))
  let H = startH
  for (let t = 0; t < 30; t++, H += 60) {
    const pos = layoutRects(sizes, W, H, centerR)
    if (pos) return { H, items: pos.map((p, i) => ({ ...p, ...sizes[i], dur: rnd(5.5, 9.5), delay: -rnd(0, 8), dx: rnd(-5, 5), dy: rnd(4, 8) })) }
  }
  return { H, items: sizes.map((sz, i) => ({ x: W / 2, y: 60 + i * 60, ...sz, dur: 7, delay: 0, dx: 0, dy: 0 })) }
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
  const D = mobile ? 62 : W < 980 ? 76 : 86
  const centerR = mobile ? 52 : 76
  const startH = mobile ? 760 : W < 980 ? 660 : 600
  const plan = useMemo(() => (W ? planField(W, D, centerR, startH) : { H: startH, items: [] }), [W, D, centerR, startH])
  const { H, items } = plan
  const openIdx = skills.findIndex((s) => s.id === openId)
  const open = openIdx >= 0 && items[openIdx] ? { s: skills[openIdx], b: items[openIdx] } : null

  return (
    <div className="fieldwrap" ref={ref} style={{ minHeight: open ? Math.max(H, open.b.y + 640) : H }}>
      <div className="field" style={{ height: H }}>
        <svg className="field__rings" width="100%" height="100%" aria-hidden="true">
          {[1.45, 2.3, 3.3].map((k) => <circle key={k} cx="50%" cy="50%" r={centerR * k} />)}
        </svg>
        <Link to="/about" className="field__core" style={{ width: centerR * 2, height: centerR * 2 }} aria-label="About Sathick A.S">
          <img src="/favicon.png" alt="Sathick A.S logo" />
        </Link>
        {items.map((b, i) => {
          const s = skills[i]
          const dim = activeCat && activeCat !== s.cat
          return (
            <motion.button
              key={s.id}
              type="button"
              className={`bubble ${s.logo ? '' : 'bubble--word'} ${dim ? 'is-dim' : ''} ${openId === s.id ? 'is-active' : ''}`}
              style={{ left: b.x - b.w / 2, top: b.y - b.h / 2, width: b.w, height: b.h, '--dur': `${b.dur}s`, '--delay': `${b.delay}s`, '--dx': `${b.dx}px`, '--dy': `${b.dy}px` }}
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.05, type: 'spring', stiffness: 200, damping: 16 }}
              onClick={() => onPick(openId === s.id ? null : s.id)}
              aria-label={s.name}
            >
              {s.logo ? (
                <>
                  <span className="bubble__disc" style={{ width: b.disc, height: b.disc, left: (b.w - b.disc) / 2, top: 0, right: 'auto', bottom: 'auto' }}><img src={s.logo} alt="" draggable="false" /></span>
                  <span className="bubble__name" style={{ top: b.disc + 3 }}>{s.name}</span>
                </>
              ) : (
                <span className="bubble__disc bubble__disc--pill"><span className="bubble__word">{s.name}</span></span>
              )}
            </motion.button>
          )
        })}
      </div>
      <AnimatePresence>
        {open && (
          <Popover key={open.s.id} rect={{ x: open.b.x - open.b.w / 2, y: open.b.y - open.b.h / 2, w: open.b.w, h: open.b.h }} width={W} onClose={() => onPick(null)} label={open.s.name}>
            <SkillCard s={open.s} />
          </Popover>
        )}
      </AnimatePresence>
    </div>
  )
}
