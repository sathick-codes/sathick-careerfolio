import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Lightbox from './Lightbox'
import Marquee from './Marquee'
import { Link } from 'react-router-dom'
import { Chip } from './ui'
import { skillById } from '../data/skills'

const List = ({ items, ordered }) => {
  const T = ordered ? 'ol' : 'ul'
  return <T className={ordered ? 'steps' : 'ticks'}>{items.map((i) => <li key={i}>{i}</li>)}</T>
}
const Sec = ({ title, children }) => (
  <section className="pblock"><h2>{title}</h2>{children}</section>
)

/** Everything about a project. Used both in the floating window and on the full project page. */
export default function ProjectBody({ p }) {
  const [lb, setLb] = useState(null)
  const figs = p.figures.filter((f) => f.section !== 'event')
  const items = figs.map((f) => ({ src: f.src, title: f.caption, subtitle: p.title }))
  const figTitle = p.figTitle || (figs.some((f) => ['cad', 'analysis', 'solution', 'electronics'].includes(f.section)) ? 'Design and Analysis' : 'Prototype')
  return (
    <div className="pbody">
      <Sec title="Overview"><p>{p.overview}</p></Sec>
      <Sec title="Problem"><p>{p.problem}</p></Sec>
      <Sec title="Objectives"><List items={p.objectives} /></Sec>
      <Sec title="Solution"><p>{p.solution}</p></Sec>
      <Sec title="Approach"><List items={p.methodology} ordered /></Sec>
      <Sec title="Engineering principles"><List items={p.principles} /></Sec>
      <Sec title="Components"><List items={p.components} /></Sec>
      {figs.length > 0 && (
        <Sec title={figTitle}>
          <Marquee>
            {figs.map((f, i) => (
              <figure className="mfig" key={f.src}>
                <button type="button" onClick={() => setLb(i)} aria-label={`Enlarge: ${f.caption}`}><img src={f.src} alt={f.caption} loading="lazy" decoding="async" draggable="false" /></button>
                <figcaption>{f.caption}</figcaption>
              </figure>
            ))}
          </Marquee>
        </Sec>
      )}
      {p.whatsNew && <Sec title="Careerfolio and this portfolio compared"><List items={p.whatsNew} /></Sec>}
      {p.why && <Sec title="Why I built this portfolio"><p>{p.why}</p></Sec>}
      <Sec title="Outcome"><p>{p.outcome}</p></Sec>
      <Sec title="My contribution"><p>{p.roleInText ? `As a ${p.role}, I ${p.contribution}` : p.contribution}</p></Sec>
      <Sec title="Skill set from this outcome">
        <div className="chips">{p.skills.map((s) => skillById[s] && <Chip key={s}>{skillById[s].name}</Chip>)}</div>
        {p.skillNote && <p className="muted" style={{ marginTop: 10, fontSize: '.85rem' }}>{p.skillNote}</p>}
      </Sec>
      {p.hire && (
        <Sec title="Need something similar?">
          <p>{p.hire.text}</p>
          <Link className="btn btn--primary" to={`/contact?mode=hire&work=${p.hire.work}`}>Hire me</Link>
        </Sec>
      )}
      <AnimatePresence>{lb !== null && <Lightbox items={items} index={lb} onIndex={setLb} onClose={() => setLb(null)} />}</AnimatePresence>
    </div>
  )
}
