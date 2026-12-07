import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { createPortal } from 'react-dom'
import { ArrowLeft, Images } from 'lucide-react'
import PageShell from '../components/PageShell'
import GalleryPost, { PostWindow } from '../components/GalleryPost'
import { PageHead } from '../components/ui'
import { usePop } from '../hooks/usePop'
import { useIsMobile } from '../hooks/useMedia'
import { gallery, galleryPath } from '../data/gallery'
import { personal } from '../data/personal'

/** Phone: full screen feed that starts at the tapped post and continues downwards. */
function Feed({ startId, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    document.getElementById(`post-${startId}`)?.scrollIntoView({ block: 'start' })
    return () => { document.body.style.overflow = '' }
  }, [startId])
  return createPortal(
    <div className="feedview" role="dialog" aria-label="Posts">
      <div className="feedview__bar"><button className="iconbtn" onClick={onClose} aria-label="Back"><ArrowLeft size={18} /></button><strong>Posts</strong></div>
      <div className="feedview__list">{gallery.map((p) => <GalleryPost key={p.id} post={p} />)}</div>
    </div>,
    document.body,
  )
}

export default function Gallery() {
  const pop = usePop()
  const mobile = useIsMobile()
  const [start, setStart] = useState(null)
  const [params, setParams] = useSearchParams()
  const open = (el, p) => {
    if (mobile) setStart(p.id)
    else pop.open(el, <PostWindow post={p} />, { label: p.caption, maxW: 950, closeRight: true })
  }
  useEffect(() => {
    const id = params.get('post')
    const post = gallery.find((g) => g.id === id)
    if (!post) return
    const t = setTimeout(() => {
      const el = document.getElementById(`tile-${id}`)
      if (mobile) setStart(id)
      else if (el && pop.ref.current) pop.open(el, <PostWindow post={post} />, { label: post.caption, maxW: 950, closeRight: true })
      setParams({}, { replace: true })
    }, 600)
    return () => clearTimeout(t)
  }, [params, mobile])
  return (
    <PageShell title="Gallery">
      <PageHead kicker="Gallery" title="Sathickgram" />
      <section className="wrap igwrap" ref={pop.ref} style={{ position: 'relative', paddingBottom: pop.isOpen ? 420 : 0 }}>
        <div className="igprofile">
          <img src="/favicon.png" alt="" width="84" height="84" />
          <div><strong>{personal.name}</strong><span>{gallery.length} posts</span></div>
        </div>
        <ul className="iggrid">
          {gallery.map((p) => (
            <li key={p.id}>
              <button type="button" id={`tile-${p.id}`} onClick={(e) => open(e.currentTarget, p)} aria-label={p.caption}>
                <img src={galleryPath(p.images[0])} alt={p.caption} loading="lazy" decoding="async" />
                {p.images.length > 1 && <Images className="iggrid__multi" size={18} />}
              </button>
            </li>
          ))}
        </ul>
        {pop.node}
      </section>
      {start && <Feed startId={start} onClose={() => setStart(null)} />}
    </PageShell>
  )
}
