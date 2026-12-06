import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import PageShell from '../components/PageShell'
import ProjectBody from '../components/ProjectBody'
import { Chip } from '../components/ui'
import { projects, projectById } from '../data/projects'

export default function ProjectDetail() {
  const { id } = useParams()
  const p = projectById[id]
  if (!p) return <Navigate to="/projects" replace />
  const idx = projects.findIndex((x) => x.id === id)
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  return (
    <PageShell title={p.title}>
      <div className="wrap pdetail">
        <Link to="/projects" className="back"><ArrowLeft size={16} /> All projects</Link>
        <header className="phero">
          <div className="phero__text">
            <p className="kicker">{p.category}</p>
            <h1>{p.title}</h1>
            {p.role && <p className="pcard__role">Role: {p.role}</p>}
            <p className="lead">{p.subtitle}</p>
            <div className="chips">
              <Chip tone="status">{p.status}</Chip>
              <Chip>{p.period}</Chip>
              {p.tools.map((t) => <Chip key={t}>{t}</Chip>)}
            </div>
            {[...(p.link ? [p.link] : []), ...(p.links || [])].length > 0 && (
              <div className="hero__cta">{[...(p.link ? [p.link] : []), ...(p.links || [])].map((l) => <a key={l.href} className="btn btn--primary" href={l.href} target="_blank" rel="noreferrer">{l.label} <ExternalLink size={16} /></a>)}</div>
            )}
          </div>
          <div className="phero__img"><img src={p.cover} alt={`${p.title} cover`} /></div>
        </header>
        <ProjectBody p={p} />
        <nav className="pager" aria-label="Other projects">
          <Link to={`/projects/${prev.id}`}><ArrowLeft size={16} /><span><small>Previous</small>{prev.title}</span></Link>
          <Link to={`/projects/${next.id}`} className="pager__r"><span><small>Next</small>{next.title}</span><ArrowRight size={16} /></Link>
        </nav>
      </div>
    </PageShell>
  )
}
