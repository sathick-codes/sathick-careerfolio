import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import PageShell from '../components/PageShell'
import Lightbox from '../components/Lightbox'
import { Chip, PageHead } from '../components/ui'
import { certificates } from '../data/certificates'
import { projectById } from '../data/projects'
import { experience } from '../data/experience'
import { skillById } from '../data/skills'

function CertLinks({ c }) {
  const l = c.link
  if (!l) return null
  return (
    <div className="chips" style={{ marginTop: 10, justifyContent: 'center' }}>
      {l.project && <Chip to={`/projects/${l.project}`} tone="skill">{projectById[l.project].title}</Chip>}
      {l.experience && <Chip to="/experience" tone="exp">{experience.find((e) => e.id === l.experience)?.org}</Chip>}
      {l.skill && <Chip to={`/skills?skill=${l.skill}`} tone="skill">{skillById[l.skill].name}</Chip>}
      {l.gallery && <Chip to="/gallery" tone="cert">Photos</Chip>}
    </div>
  )
}

export default function Certifications() {
  const [params, setParams] = useSearchParams()
  const [open, setOpen] = useState(null)
  // landscape certificates first, then portrait ones; original order kept inside each group
  const ordered = useMemo(() => [...certificates.filter((c) => c.w >= c.h), ...certificates.filter((c) => c.w < c.h)], [])
  const viewItems = useMemo(() => ordered.map((c) => ({ src: c.image, title: c.title, subtitle: `${c.issuer} · ${c.date}`, body: c.desc, extra: <CertLinks c={c} /> })), [ordered])

  useEffect(() => {
    const n = Number(params.get('cert'))
    if (n) { const i = ordered.findIndex((c) => c.id === n); if (i >= 0) setOpen(i) }
  }, [params, ordered])
  const close = () => { setOpen(null); if (params.get('cert')) setParams({}, { replace: true }) }

  return (
    <PageShell title="Certifications">
      <PageHead kicker="Certifications" title={`${certificates.length} certificates`} />
      <section className="wrap wrap--wide">
        <ul className="certs">
          {ordered.map((c, i) => (
            <li key={c.id} style={{ '--dur': `${7 + (i % 4)}s`, '--delay': `${-(i % 7) * 1.1}s` }}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Open certificate: ${c.title}`}>
                <img src={c.image} alt={c.title} width={c.w} height={c.h} loading="lazy" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
      </section>
      <AnimatePresence>
        {open !== null && <Lightbox items={viewItems} index={open} onIndex={setOpen} onClose={close} />}
      </AnimatePresence>
    </PageShell>
  )
}
