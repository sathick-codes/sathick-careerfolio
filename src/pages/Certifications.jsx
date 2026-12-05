import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Eye } from 'lucide-react'
import PageShell from '../components/PageShell'
import ZoomCard from '../components/ZoomCard'
import Lightbox from '../components/Lightbox'
import { Chip, PageHead } from '../components/ui'
import { useWidth } from '../hooks/useSize'
import { certificates } from '../data/certificates'
import { projectById } from '../data/projects'
import { experience } from '../data/experience'
import { skillById } from '../data/skills'

const types = ['All', 'Award', 'Internship', 'Course', 'Event', 'Workshop', 'Membership']

function CertLinks({ c }) {
  const l = c.link
  if (!l) return null
  return (
    <div className="chips" style={{ marginTop: 10 }}>
      {l.project && <Chip to={`/projects/${l.project}`} tone="skill">{projectById[l.project].title}</Chip>}
      {l.experience && <Chip to="/experience" tone="exp">{experience.find((e) => e.id === l.experience)?.org}</Chip>}
      {l.skill && <Chip to={`/skills?skill=${l.skill}`} tone="skill">{skillById[l.skill].name}</Chip>}
      {l.gallery && <Chip to="/gallery" tone="cert">See photos</Chip>}
    </div>
  )
}

export default function Certifications() {
  const [params, setParams] = useSearchParams()
  const [type, setType] = useState('All')
  const [ref, W] = useWidth()
  const list = useMemo(() => certificates.filter((c) => type === 'All' || c.type === type), [type])
  const [open, setOpen] = useState(null)

  useEffect(() => {
    const n = Number(params.get('cert'))
    if (n) { const i = certificates.findIndex((c) => c.id === n); if (i >= 0) { setType('All'); setOpen(i) } }
  }, [params])

  const mobile = W > 0 && W < 640
  const cols = !W ? 1 : mobile ? 2 : Math.max(2, Math.min(5, Math.floor(W / 230)))
  const gap = mobile ? 12 : 22
  const w = Math.floor((W - gap * (cols - 1)) / cols)
  const h = Math.round(w * 0.9)
  const rows = Math.ceil(list.length / cols)
  const z = Math.max(1.5, Math.min(3, (W - 8) / w))
  const close = () => { setOpen(null); if (params.get('cert')) setParams({}, { replace: true }) }
  const viewItems = certificates.map((c) => ({ src: c.image, title: c.title, subtitle: `${c.issuer} · ${c.date}`, body: c.desc, extra: <CertLinks c={c} /> }))

  return (
    <PageShell title="Certifications">
      <PageHead kicker="Certifications" title={`${certificates.length} certificates`} lead="Awards, internships, courses and memberships. Hover a certificate to zoom; click to open it in full." />
      <section className="wrap wrap--wide">
        <div className="legend" role="group" aria-label="Filter certificates">
          {types.map((t) => <button key={t} className={`chipbtn ${type === t ? 'is-on' : ''}`} onClick={() => setType(t)}>{t}</button>)}
        </div>
        <div ref={ref} className="certgrid" style={{ rowGap: gap + 4 }}>
          {W > 0 && list.map((c, i) => {
            const col = i % cols, row = Math.floor(i / cols)
            return (
              <div key={c.id} style={{ width: w, height: h, marginRight: col === cols - 1 ? 0 : gap, display: 'inline-block', verticalAlign: 'top', marginBottom: gap + 4 }}>
                <ZoomCard src={c.image} title={c.title} sub={`${c.issuer} · ${c.date}`} w={w} h={h} ox={cols === 1 ? 0.5 : col / (cols - 1)} oy={rows === 1 ? 0.5 : Math.min(1, row / Math.max(1, rows - 1)) * 0.5} z={z} delay={-(i % 7) * 1.1} dur={7 + (i % 3)} amp={4} onOpen={() => setOpen(certificates.findIndex((x) => x.id === c.id))} tag={String(c.id).padStart(2, '0')} />
              </div>
            )
          })}
        </div>

        <h2 className="indexhead">Certificate index</h2>
        <div className="tablewrap">
          <table className="ctable">
            <thead><tr><th>#</th><th>Title</th><th>Issued by</th><th>Date</th><th /></tr></thead>
            <tbody>
              {certificates.map((c, i) => (
                <tr key={c.id}>
                  <td>{String(c.id).padStart(2, '0')}</td>
                  <td><strong>{c.title}</strong><small>{c.desc}</small></td>
                  <td>{c.issuer}</td>
                  <td>{c.date}</td>
                  <td><button className="btn btn--sm" onClick={() => setOpen(i)}><Eye size={14} /> View Certificate</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <AnimatePresence>
        {open !== null && <Lightbox items={viewItems} index={open} onIndex={setOpen} onClose={close} />}
      </AnimatePresence>
    </PageShell>
  )
}
