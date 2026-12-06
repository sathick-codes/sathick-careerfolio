import { useNavigate } from 'react-router-dom'
import PageShell from '../components/PageShell'
import { PageHead, Reveal } from '../components/ui'
import { ProjectTile, ProjectWindow } from '../components/ProjectTile'
import { usePop } from '../hooks/usePop'
import { projects } from '../data/projects'

export default function Projects() {
  const pop = usePop()
  const nav = useNavigate()
  const open = (el, p) => pop.open(el, <ProjectWindow p={p} />, { label: p.title, maxW: 820, onMaximize: () => nav(`/projects/${p.id}`) })
  return (
    <PageShell title="Projects">
      <PageHead kicker="Projects" title="Engineering projects" />
      <section className="wrap" ref={pop.ref} style={{ position: 'relative', paddingBottom: pop.isOpen ? 360 : 0 }}>
        <ul className="cards3">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 3) * 0.07}><ProjectTile p={p} i={i} onOpen={open} /></Reveal>
          ))}
        </ul>
        {pop.node}
      </section>
    </PageShell>
  )
}
