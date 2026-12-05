import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import PageShell from '../components/PageShell'
import Popover from '../components/Popover'
import { Chip, PageHead, Reveal } from '../components/ui'
import { experience } from '../data/experience'
import { education, learning } from '../data/education'
import { skillById } from '../data/skills'
import { projectById } from '../data/projects'

export default function Experience() {
  const loc = useLocation()
  const wrap = useRef(null)
  const [sel, setSel] = useState(null) // {e, anchor}
  const [W, setW] = useState(900)

  useEffect(() => {
    const on = () => wrap.current && setW(wrap.current.clientWidth)
    on(); window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])

  const openFor = (e, el) => {
    const c = wrap.current.getBoundingClientRect(), r = el.getBoundingClientRect()
    setSel({ e, anchor: { x: r.left - c.left + r.width / 2, y: r.bottom - c.top } })
  }
  useEffect(() => {
    if (loc.state?.open) {
      const e = experience.find((x) => x.id === loc.state.open)
      setTimeout(() => { const el = document.getElementById(`exp-${loc.state.open}`); if (e && el && wrap.current) openFor(e, el) }, 500)
    }
  }, [loc.state])
  useEffect(() => {
    if (loc.hash) setTimeout(() => document.querySelector(loc.hash)?.scrollIntoView({ behavior: 'smooth' }), 450)
  }, [loc.hash])

  const eduItems = [...education, { ...learning }]

  return (
    <PageShell title="Experience">
      <PageHead kicker="Experience and Education" title="Where I’ve worked and learned" />
      <section className="wrap" ref={wrap} style={{ position: 'relative', paddingBottom: sel ? 520 : 0 }}>
        <h2 className="sechead">Experience</h2>
        <ul className="cards3">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.id} delay={(i % 3) * 0.07}>
              <button id={`exp-${e.id}`} className="icard" style={{ '--fd': `${6 + (i % 3)}s`, '--fl': `${-i}s` }} onClick={(ev) => (sel?.e.id === e.id ? setSel(null) : openFor(e, ev.currentTarget))}>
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

        {sel && (
          <Popover anchor={sel.anchor} width={W} onClose={() => setSel(null)} label={sel.e.role} maxW={520}>
            <div className="spanel">
              <p className="kicker">{sel.e.duration} · {sel.e.place}</p>
              <h2>{sel.e.role}</h2>
              <p className="icard__org">{sel.e.org}</p>
              <p className="spanel__lead">{sel.e.summary}</p>
              <ul className="ticks">{sel.e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <div className="chips">
                {sel.e.skills.map((s) => skillById[s] && <Chip key={s} to={`/skills?skill=${s}`} tone="skill">{skillById[s].name}</Chip>)}
                {sel.e.projects.map((p) => <Chip key={p} to={`/projects/${p}`} tone="exp">{projectById[p].title}</Chip>)}
                {sel.e.certificate && <Chip to={`/certifications?cert=${sel.e.certificate}`} tone="cert">Certificate</Chip>}
              </div>
            </div>
          </Popover>
        )}
      </section>
    </PageShell>
  )
}
