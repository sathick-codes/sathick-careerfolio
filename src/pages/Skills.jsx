import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageShell from '../components/PageShell'
import SkillField from '../components/SkillField'
import { PageHead } from '../components/ui'
import { categories, skills } from '../data/skills'

export default function Skills() {
  const [params, setParams] = useSearchParams()
  const [cat, setCat] = useState(null)
  const [openId, setOpenId] = useState(params.get('skill'))
  useEffect(() => { setOpenId(params.get('skill')) }, [params])
  const pick = (id) => { setOpenId(id); setParams(id ? { skill: id } : {}, { replace: true }) }

  return (
    <PageShell title="Skills">
      <PageHead kicker="Skills" title="Tools, methods and strengths" />
      <section className="wrap">
        <div className="legend" role="group" aria-label="Filter by category">
          <button className={`chipbtn ${!cat ? 'is-on' : ''}`} onClick={() => setCat(null)}>All</button>
          {categories.map((c) => <button key={c.id} className={`chipbtn ${cat === c.id ? 'is-on' : ''}`} onClick={() => setCat(cat === c.id ? null : c.id)}>{c.label}</button>)}
        </div>
        <SkillField onPick={pick} activeCat={cat} openId={openId} />
      </section>

      <section className="wrap skillmap" aria-label="Skills by category">
        {['technical', 'professional'].map((g) => (
          <div key={g}>
            <h2>{g === 'technical' ? 'Technical skills' : 'Professional and digital skills'}</h2>
            {categories.filter((c) => c.group === g).map((c) => (
              <div className="skillmap__cat" key={c.id}>
                <h3>{c.label}</h3>
                <ul>
                  {skills.filter((s) => s.cat === c.id).map((s) => (
                    <li key={s.id}>
                      <span className="skillmap__name">{s.name}</span>
                      {s.pct != null && <span className="bars__track bars__track--thin"><span className="bars__fill is-in" style={{ '--p': `${s.pct}%` }} /></span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </section>
    </PageShell>
  )
}
