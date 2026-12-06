import { ArrowRight, ExternalLink } from 'lucide-react'
import { Chip } from './ui'
import ProjectBody from './ProjectBody'

export function ProjectTile({ p, i = 0, onOpen }) {
  return (
    <button type="button" className="pcard" style={{ '--fd': `${6 + (i % 4)}s`, '--fl': `${-i * 1.1}s` }} onClick={(e) => onOpen(e.currentTarget, p)} aria-label={`Open ${p.title}`}>
      <span className="pcard__img"><img src={p.cover} alt={`${p.title} cover`} loading="lazy" decoding="async" /></span>
      <span className="pcard__body">
        <span className="pcard__cat">{p.category}</span>
        <h3>{p.title}</h3>
        {p.role && <span className="pcard__role">Role: {p.role}</span>}
        <p>{p.short}</p>
        <span className="pcard__foot"><span className="status">{p.status}</span><span className="pcard__more">View details <ArrowRight size={15} /></span></span>
      </span>
    </button>
  )
}

/** Wide floating window: the same details as the full project page. */
export function ProjectWindow({ p }) {
  return (
    <div className="pwin">
      <img src={p.cover} alt={`${p.title} cover`} />
      <p className="kicker">{p.category}</p>
      <h2>{p.title}</h2>
      {p.role && <p className="pcard__role">Role: {p.role}</p>}
      <p className="muted">{p.subtitle}</p>
      <div className="chips"><Chip tone="status">{p.status}</Chip><Chip>{p.period}</Chip>{p.tools.map((t) => <Chip key={t}>{t}</Chip>)}</div>
      {[...(p.link ? [p.link] : []), ...(p.links || [])].map((l) => <p key={l.href} style={{ marginTop: 10 }}><a className="textlink" href={l.href} target="_blank" rel="noreferrer">{l.label} <ExternalLink size={15} /></a></p>)}
      <ProjectBody p={p} />
    </div>
  )
}
