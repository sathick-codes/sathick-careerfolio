import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { MapPin } from 'lucide-react'
import PageShell from '../components/PageShell'
import { Chip, Modal, PageHead, Reveal } from '../components/ui'
import { experience } from '../data/experience'
import { education, learning } from '../data/education'
import { skillById } from '../data/skills'
import { projectById } from '../data/projects'
import { certificates } from '../data/certificates'

export default function Experience() {
  const loc = useLocation()
  const [sel, setSel] = useState(null)
  useEffect(() => {
    if (loc.state?.open) setSel(experience.find((e) => e.id === loc.state.open) || null)
  }, [loc.state])
  useEffect(() => {
    if (loc.hash) setTimeout(() => document.querySelector(loc.hash)?.scrollIntoView({ behavior: 'smooth' }), 450)
  }, [loc.hash])

  const eduItems = [...education, { ...learning, points: [learning.detail] }]

  return (
    <PageShell title="Experience">
      <PageHead kicker="Experience & Education" title="Where I’ve worked and learned" lead="Select a card for the full detail and the skills, projects and certificates connected to it." />
      <section className="wrap">
        <h2 className="sechead">Experience</h2>
        <ul className="cards3">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.id} delay={(i % 3) * 0.07}>
              <button className="icard" style={{ '--fd': `${6 + (i % 3)}s`, '--fl': `${-i}s` }} onClick={() => setSel(e)}>
                <span className="icard__dur">{e.duration}</span>
                <h3>{e.role}</h3>
                <span className="icard__org">{e.org}</span>
                <span className="icard__place"><MapPin size={13} /> {e.place} · {e.domain}</span>
                <p>{e.summary}</p>
                <span className="icard__more">Read more →</span>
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
                {e.links?.length > 0 && <div className="chips">{e.links.map((l) => <Chip key={l.to} to={l.to} tone="skill">{l.label}</Chip>)}</div>}
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <AnimatePresence>
        {sel && (
          <Modal onClose={() => setSel(null)} label={sel.role}>
            <div className="spanel">
              <p className="kicker">{sel.duration} · {sel.place}</p>
              <h2>{sel.role}</h2>
              <p className="icard__org">{sel.org}</p>
              <p className="spanel__lead">{sel.summary}</p>
              <ul className="ticks">{sel.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <div className="spanel__links">
                <h3>Connected</h3>
                <div className="chips">
                  {sel.skills.map((s) => skillById[s] && <Chip key={s} to={`/skills?skill=${s}`} tone="skill">{skillById[s].name}</Chip>)}
                  {sel.projects.map((p) => <Chip key={p} to={`/projects/${p}`} tone="exp">{projectById[p].title}</Chip>)}
                  {sel.certificate && <Chip to={`/certifications?cert=${sel.certificate}`} tone="cert">Certificate #{sel.certificate}</Chip>}
                </div>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </PageShell>
  )
}
