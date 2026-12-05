import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageShell from '../components/PageShell'
import { PageHead, Reveal } from '../components/ui'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <PageShell title="Projects">
      <PageHead kicker="Projects" title="Engineering projects" lead="Competition entries, course projects and self-driven prototypes. Open a card for the full story — problem, design, analysis and my contribution." />
      <section className="wrap">
        <ul className="cards3">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 3) * 0.07} className="floatcard" >
              <Link to={`/projects/${p.id}`} className="pcard" style={{ '--fd': `${6 + (i % 4)}s`, '--fl': `${-i * 1.1}s` }}>
                <span className="pcard__img"><img src={p.cover} alt={`${p.title} cover`} loading="lazy" decoding="async" /></span>
                <span className="pcard__body">
                  <span className="pcard__cat">{p.category}</span>
                  <h2>{p.title}</h2>
                  <p>{p.short}</p>
                  <span className="pcard__foot">
                    <span className="status">{p.status}</span>
                    <span className="pcard__more">View details <ArrowRight size={15} /></span>
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
    </PageShell>
  )
}
