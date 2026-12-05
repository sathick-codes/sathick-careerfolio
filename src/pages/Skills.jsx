import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import PageShell from '../components/PageShell'
import SkillField from '../components/SkillField'
import { Chip, Modal, PageHead } from '../components/ui'
import { categories, skillById, skills } from '../data/skills'
import { projectById } from '../data/projects'
import { experience } from '../data/experience'
import { certificates } from '../data/certificates'

function SkillPanel({ s, onClose }) {
  const cat = categories.find((c) => c.id === s.cat)
  return (
    <Modal onClose={onClose} label={`${s.name} details`}>
      <div className="spanel">
        <div className="spanel__head">
          <span className="spanel__logo">{s.logo ? <img src={s.logo} alt="" /> : <b>{s.name.slice(0, 2)}</b>}</span>
          <div>
            <p className="kicker">{cat?.label}</p>
            <h2>{s.name}</h2>
          </div>
          {s.pct != null && <span className="spanel__pct">{s.pct}%</span>}
        </div>
        {s.pct != null && <div className="bars__track"><span className="bars__fill is-in" style={{ '--p': `${s.pct}%` }} /></div>}
        <p className="spanel__lead">{s.headline}</p>
        <ul className="ticks">{s.details.map((d) => <li key={d}>{d}</li>)}</ul>
        {(s.projects.length > 0 || s.experience.length > 0 || s.certs.length > 0) && (
          <div className="spanel__links">
            <h3>Applied in</h3>
            <div className="chips">
              {s.projects.map((id) => projectById[id] && <Chip key={id} to={`/projects/${id}`} tone="skill">{projectById[id].title}</Chip>)}
              {s.experience.map((id) => { const e = experience.find((x) => x.id === id); return e && <Chip key={id} to="/experience" tone="exp">{e.org}</Chip> })}
              {s.certs.map((n) => { const c = certificates.find((x) => x.id === n); return c && <Chip key={n} to={`/certifications?cert=${n}`} tone="cert">{c.title}</Chip> })}
            </div>
          </div>
        )}
      </div>
    </Modal>
  )
}

export default function Skills() {
  const [params, setParams] = useSearchParams()
  const [cat, setCat] = useState(null)
  const [openId, setOpenId] = useState(params.get('skill'))

  useEffect(() => { setOpenId(params.get('skill')) }, [params])
  const pick = (id) => { setOpenId(id); setParams(id ? { skill: id } : {}, { replace: true }) }
  const sel = openId ? skillById[openId] : null

  return (
    <PageShell title="Skills">
      <PageHead kicker="Skills" title="Tools, methods and strengths" lead="Tap any bubble to see what I’ve done with it. The S2K logo in the middle leads to my story." />
      <section className="wrap">
        <div className="legend" role="group" aria-label="Filter by category">
          <button className={`chipbtn ${!cat ? 'is-on' : ''}`} onClick={() => setCat(null)}>All</button>
          {categories.map((c) => <button key={c.id} className={`chipbtn ${cat === c.id ? 'is-on' : ''}`} onClick={() => setCat(cat === c.id ? null : c.id)}>{c.label}</button>)}
        </div>
        <SkillField onPick={pick} activeCat={cat} activeId={openId} />
      </section>

      <section className="wrap skillmap" aria-label="Skills by category">
        {['technical', 'professional'].map((g) => (
          <div key={g}>
            <h2>{g === 'technical' ? 'Technical skills' : 'Professional & digital skills'}</h2>
            {categories.filter((c) => c.group === g).map((c) => (
              <div className="skillmap__cat" key={c.id}>
                <h3>{c.label}</h3>
                <ul>
                  {skills.filter((s) => s.cat === c.id).map((s) => (
                    <li key={s.id}>
                      <button onClick={() => pick(s.id)}>
                        <span>{s.name}</span>{s.pct != null && <b>{s.pct}%</b>}
                      </button>
                      {s.pct != null && <span className="bars__track bars__track--thin"><span className="bars__fill is-in" style={{ '--p': `${s.pct}%` }} /></span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </section>

      <AnimatePresence>{sel && <SkillPanel s={sel} onClose={() => pick(null)} />}</AnimatePresence>
    </PageShell>
  )
}
