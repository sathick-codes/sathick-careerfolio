import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import PageShell from '../components/PageShell'
import Timeline from '../components/Timeline'
import { Chip, PageHead } from '../components/ui'
import { usePop } from '../hooks/usePop'
import { experience } from '../data/experience'
import { education, learning } from '../data/education'
import { skillById } from '../data/skills'
import { projectById } from '../data/projects'

export default function Experience() {
  const loc = useLocation()
  const pop = usePop()
  const content = (e) => (
    <div className="spanel">
      <p className="kicker">{e.duration} · {e.place}</p>
      <h2>{e.role}</h2>
      <p className="icard__org">{e.org}</p>
      <p className="spanel__lead">{e.summary}</p>
      <ul className="ticks">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <div className="chips">
        {e.skills.map((s) => skillById[s] && <Chip key={s} to={`/skills?skill=${s}`} tone="skill">{skillById[s].name}</Chip>)}
        {e.projects.map((p) => <Chip key={p} to={`/projects/${p}`} tone="exp">{projectById[p].title}</Chip>)}
        {e.certificate && <Chip to={`/certifications?cert=${e.certificate}`} tone="cert">Certificate</Chip>}
      </div>
    </div>
  )
  const openFor = (e, el) => pop.open(el, content(e), { label: e.role, maxW: 520 })
  useEffect(() => {
    if (loc.state?.open) {
      const e = experience.find((x) => x.id === loc.state.open)
      const t = setTimeout(() => { const el = document.getElementById(`tl-${loc.state.open}`) || document.querySelector('.tlcard--l, .tlm button'); if (e && el && pop.ref.current) openFor(e, el) }, 700)
      return () => clearTimeout(t)
    }
  }, [loc.state])
  const asme = experience.find((e) => e.id === 'asme')
  return (
    <PageShell title="Experience">
      <PageHead kicker="Experience" title="Experience" />
      <section className="wrap" ref={pop.ref} style={{ position: 'relative', paddingBottom: pop.isOpen ? 520 : 0 }}>
        <Timeline onOpen={openFor} />
        <h2 className="sechead" id="education">Education</h2>
        <ul className="cards3">
          {[...education, learning].map((e, i) => (
            <li key={e.id}>
              <div className="icard icard--static" style={{ '--fd': `${6 + i}s`, '--fl': `${-i}s` }}>
                <span className="icard__dur">{e.duration}</span>
                <h3>{e.degree}</h3>
                <span className="icard__org">{e.institution}</span>
                <p>{e.detail}</p>
              </div>
            </li>
          ))}
        </ul>
        {pop.node}
      </section>
    </PageShell>
  )
}
