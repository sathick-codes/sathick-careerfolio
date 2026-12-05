import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import PageShell from '../components/PageShell'
import Lightbox from '../components/Lightbox'
import { Chip, Reveal } from '../components/ui'
import Marquee from '../components/Marquee'
import { projects, projectById } from '../data/projects'
import { skillById } from '../data/skills'

function Block({ title, children }) {
  return (
    <Reveal className="pblock">
      <div className="pblock__text"><h2>{title}</h2>{children}</div>
    </Reveal>
  )
}
const List = ({ items, ordered }) => {
  const T = ordered ? 'ol' : 'ul'
  return <T className={ordered ? 'steps' : 'ticks'}>{items.map((i) => <li key={i}>{i}</li>)}</T>
}

export default function ProjectDetail() {
  const { id } = useParams()
  const p = projectById[id]
  const [lb, setLb] = useState(null)
  if (!p) return <Navigate to="/projects" replace />
  const idx = projects.findIndex((x) => x.id === id)
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  const figs = p.figures.filter((f) => f.section !== 'event')
  const items = figs.map((f) => ({ src: f.src, title: f.caption, subtitle: p.title }))
  const figTitle = figs.some((f) => ['cad', 'analysis', 'solution', 'electronics'].includes(f.section)) ? 'Design and Analysis' : 'Prototype'

  return (
    <PageShell title={p.title}>
      <div className="wrap pdetail">
        <Link to="/projects" className="back"><ArrowLeft size={16} /> All projects</Link>
        <header className="phero">
          <div className="phero__text">
            <p className="kicker">{p.category}</p>
            <h1>{p.title}</h1>
            <p className="lead">{p.subtitle}</p>
            <div className="chips">
              <Chip tone="status">{p.status}</Chip>
              <Chip>{p.period}</Chip>
              {p.tools.map((t) => <Chip key={t}>{t}</Chip>)}
            </div>
            {p.link && <div className="hero__cta"><a className="btn btn--primary" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label} <ExternalLink size={16} /></a></div>}
          </div>
          <div className="phero__img"><img src={p.cover} alt={`${p.title} cover`} /></div>
        </header>

        <Block title="Overview"><p>{p.overview}</p></Block>
        <Block title="Problem"><p>{p.problem}</p></Block>
        <Block title="Objectives"><List items={p.objectives} /></Block>
        <Block title="Solution"><p>{p.solution}</p></Block>
        <Block title="Approach"><List items={p.methodology} ordered /></Block>
        <Block title="Engineering principles"><List items={p.principles} /></Block>
        <Block title="Components"><List items={p.components} /></Block>
        {figs.length > 0 && (
          <Reveal className="pblock">
            <h2>{figTitle}</h2>
            <Marquee minItems={4}>
              {figs.map((f, i) => (
                <figure className="mfig" key={f.src}>
                  <button type="button" onClick={() => setLb(i)} aria-label={`Enlarge: ${f.caption}`}><img src={f.src} alt={f.caption} loading="lazy" decoding="async" /></button>
                  <figcaption>{f.caption}</figcaption>
                </figure>
              ))}
            </Marquee>
          </Reveal>
        )}
        <Block title="Outcome"><p>{p.outcome}</p></Block>
        <Block title="My contribution"><p>{p.contribution}</p></Block>

        <Reveal className="pblock">
          <h2>Skill set from this outcome</h2>
          <div className="chips">
            {p.skills.map((s) => skillById[s] && <Chip key={s}>{skillById[s].name}</Chip>)}
          </div>
        </Reveal>

        <nav className="pager" aria-label="Other projects">
          <Link to={`/projects/${prev.id}`}><ArrowLeft size={16} /><span><small>Previous</small>{prev.title}</span></Link>
          <Link to={`/projects/${next.id}`} className="pager__r"><span><small>Next</small>{next.title}</span><ArrowRight size={16} /></Link>
        </nav>
      </div>
      <AnimatePresence>
        {lb !== null && <Lightbox items={items} index={lb} onIndex={setLb} onClose={() => setLb(null)} />}
      </AnimatePresence>
    </PageShell>
  )
}
