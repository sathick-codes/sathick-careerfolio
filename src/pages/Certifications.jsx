import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageShell from '../components/PageShell'
import Marquee from '../components/Marquee'
import { Chip, PageHead, Reveal } from '../components/ui'
import { usePop } from '../hooks/usePop'
import { certificates } from '../data/certificates'
import { projectById } from '../data/projects'
import { experience } from '../data/experience'
import { skillById } from '../data/skills'

const groups = [
  { id: 'achievements', title: 'Achievements', types: ['Award'] },
  { id: 'internships', title: 'Internships and Memberships', types: ['Internship', 'Membership'] },
  { id: 'courses', title: 'Courses', types: ['Course'] },
  { id: 'workshops', title: 'Workshops and Events', types: ['Workshop', 'Event'] },
]
const byAspect = (a, b) => (b.w >= b.h) - (a.w >= a.h)

function CertLinks({ c }) {
  const l = c.link
  if (!l) return null
  return (
    <div className="chips" style={{ marginTop: 12 }}>
      {l.project && <Chip to={`/projects/${l.project}`} tone="skill">{projectById[l.project].title}</Chip>}
      {l.experience && <Chip to="/experience" tone="exp">{experience.find((e) => e.id === l.experience)?.org}</Chip>}
      {l.skill && <Chip to={`/skills?skill=${l.skill}`} tone="skill">{skillById[l.skill].name}</Chip>}
      {l.gallery && <Chip to={`/gallery?post=${l.gallery}`} tone="cert">Photos</Chip>}
    </div>
  )
}

const CertCard = ({ c }) => (
  <div className="spanel certwin">
    <img src={c.image} alt={c.title} />
    <h2>{c.title}</h2>
    <p className="icard__org">{c.issuer}</p>
    <p className="muted">{c.date}</p>
    <p>{c.desc}</p>
    <CertLinks c={c} />
  </div>
)

export default function Certifications() {
  const [params, setParams] = useSearchParams()
  const pop = usePop()
  const open = (el, c) => pop.open(el, <CertCard c={c} />, { label: c.title, maxW: 520 })

  useEffect(() => {
    const n = Number(params.get('cert'))
    const c = certificates.find((x) => x.id === n)
    if (!c) return
    const g = groups.find((x) => x.types.includes(c.type))
    const t = setTimeout(() => { const el = document.getElementById(`cg-${g.id}`); if (el && pop.ref.current) pop.open(el, <CertCard c={c} />, { label: c.title, maxW: 520 }); setParams({}, { replace: true }) }, 600)
    return () => clearTimeout(t)
  }, [params])

  return (
    <PageShell title="Certifications">
      <PageHead kicker="Certifications" title={`${certificates.length} certificates`} small />
      <section className="wrap wrap--wide" ref={pop.ref} style={{ position: 'relative', paddingBottom: pop.isOpen ? 560 : 0 }}>
        {groups.map((g, gi) => {
          const list = certificates.filter((c) => g.types.includes(c.type)).sort(byAspect)
          if (!list.length) return null
          return (
            <Reveal className="certgroup" key={g.id}><div id={`cg-${g.id}`}>
              <h2>{g.title}</h2>
              <Marquee reverse={gi % 2 === 1} alwaysLoop>
                {list.map((c) => (
                  <button key={c.id} type="button" className="certitem" onClick={(e) => open(e.currentTarget, c)} aria-label={`Open certificate: ${c.title}`}>
                    <img src={c.image} alt={c.title} width={c.w} height={c.h} loading="lazy" decoding="async" />
                  </button>
                ))}
              </Marquee>
            </div></Reveal>
          )
        })}
        {pop.node}
      </section>
    </PageShell>
  )
}
