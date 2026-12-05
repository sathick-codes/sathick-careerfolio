import PageShell from '../components/PageShell'
import GalleryPost from '../components/GalleryPost'
import { PageHead } from '../components/ui'
import { gallery } from '../data/gallery'

export default function Gallery() {
  return (
    <PageShell title="Gallery">
      <PageHead kicker="Gallery" title="Moments and milestones" />
      <section className="wrap feed">
        {gallery.map((p) => <GalleryPost key={p.id} post={p} />)}
      </section>
    </PageShell>
  )
}
