import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import PageShell from '../components/PageShell'
import { usePop } from '../hooks/usePop'
import { Chip, PageHead, Reveal } from '../components/ui'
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
      setTimeout(() => { const el = document.getElementById(`exp-${loc.state.open}`); if (e && el && pop.ref.current) openFor(e, el) }, 500)
    }
  }, [loc.state])
  useEffect(() => {
    if (loc.hash) setTimeout(() => document.querySelector(loc.hash)?.scrollIntoView({ behavior: 'smooth' }), 450)
  }, [loc.hash])

  const eduItems = [...education, { ...learning }]

  return (
    <PageShell title="Experience">
      <PageHead kicker="Experience and Education" title="Where I’ve worked and learned" />
      <section className="wrap" ref={pop.ref} style={{ position: 'relative', paddingBottom: pop.isOpen ? 520 : 0 }}>
        <h2 className="sechead">Experience</h2>
        <ul className="cards3">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.id} delay={(i % 3) * 0.07}>
              <button id={`exp-${e.id}`} className="icard" style={{ '--fd': `${6 + (i % 3)}s`, '--fl': `${-i}s` }} onClick={(ev) => openFor(e, ev.currentTarget)}>
                <span className="icard__dur">{e.duration}</span>
                <h3>{e.role}</h3>
                <span className="icard__org">{e.org}</span>
                <span className="icard__place"><MapPin size={13} /> {e.place} · {e.domain}</span>
                <p>{e.summary}</p>
              </button>
            </Reveal>
          ))}
        </ul>

        <h2 className="sechead" id="education">Education</h2>
        <ul className="cards3">
          {eduItems.map((e, i) => (
            <Reveal as="li" key={e.id} delay={i * 0.07}>
              <div className="icard icard--static" style={{ '--fd': `${6 + i}s`, '--fl': `${-i}s` }}>
                <span className="icard__dur">{e.duration}</span>
                <h3>{e.degree}</h3>
                <span className="icard__org">{e.institution}</span>
                <p>{e.detail}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        {pop.node}
      </section>
    </PageShell>
  )
}
