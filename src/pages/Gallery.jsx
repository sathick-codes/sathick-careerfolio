import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import PageShell from '../components/PageShell'
import ScatterGallery from '../components/ScatterGallery'
import Lightbox from '../components/Lightbox'
import { PageHead } from '../components/ui'
import { gallery, galleryPath } from '../data/gallery'

export default function Gallery() {
  const items = useMemo(() => gallery.map((g) => ({ ...g, src: galleryPath(g.file) })), [])
  const [open, setOpen] = useState(null)
  return (
    <PageShell title="Gallery">
      <PageHead kicker="Gallery" title="Moments & milestones" lead={`${items.length} photographs from events, competitions, team work and travels. Hover to zoom, click to view full size.`} />
      <section className="wrap wrap--wide">
        <ScatterGallery items={items} onOpen={setOpen} />
      </section>
      <AnimatePresence>
        {open !== null && <Lightbox items={items.map((i) => ({ src: i.src, title: i.title }))} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </PageShell>
  )
}
