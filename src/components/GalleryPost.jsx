import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { personal } from '../data/personal'
import { BASE_LIKES, galleryPath } from '../data/gallery'

export function useLike(id) {
  const key = `like:${id}`
  const [liked, setLiked] = useState(false)
  useEffect(() => { try { setLiked(localStorage.getItem(key) === '1') } catch { /* private mode */ } }, [key])
  const toggle = () => {
    const n = !liked
    setLiked(n)
    try { localStorage.setItem(key, n ? '1' : '0') } catch { /* ignore */ }
  }
  return [liked, toggle, BASE_LIKES + (liked ? 1 : 0)]
}

/** Swipeable photo set with dots. */
export function Carousel({ post }) {
  const track = useRef(null)
  const [i, setI] = useState(0)
  const onScroll = () => { const el = track.current; if (el) setI(Math.round(el.scrollLeft / el.clientWidth)) }
  const go = (d) => { const el = track.current; el.scrollTo({ left: Math.max(0, Math.min(post.images.length - 1, i + d)) * el.clientWidth, behavior: 'smooth' }) }
  const n = post.images.length
  return (
    <div className="carousel">
      <div className="post__media">
        <div className="post__track" ref={track} onScroll={onScroll}>
          {post.images.map((f, k) => (
            <div className="post__slide" key={f}><div className="post__frame"><img src={galleryPath(f)} alt={`${post.caption} (${k + 1} of ${n})`} loading={k < 2 ? 'eager' : 'lazy'} decoding="async" draggable="false" />{n > 1 && <span className="post__count">{k + 1}/{n}</span>}</div></div>
          ))}
        </div>
        {n > 1 && (
          <>
            {i > 0 && <button className="post__nav post__nav--l" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft size={20} /></button>}
            {i < n - 1 && <button className="post__nav post__nav--r" onClick={() => go(1)} aria-label="Next photo"><ChevronRight size={20} /></button>}
          </>
        )}
      </div>
      {n > 1 && <div className="post__dots" aria-hidden="true">{post.images.map((f, k) => <span key={f} className={k === i ? 'is-on' : ''} />)}</div>}
    </div>
  )
}

function Head() {
  return (
    <header className="post__head">
      <img src="/favicon.png" alt="" width="40" height="40" />
      <strong>{personal.name}</strong>
    </header>
  )
}

function Meta({ post }) {
  const [liked, toggle, count] = useLike(post.id)
  return (
    <div className="post__body">
      <button className={`post__like ${liked ? 'is-on' : ''}`} onClick={toggle} aria-pressed={liked} aria-label={liked ? 'Unlike' : 'Like'}>
        <Heart size={26} fill={liked ? 'currentColor' : 'none'} />
      </button>
      <p className="post__likes"><b>{count} likes</b></p>
      <p className="post__cap"><b>{personal.name}</b> {post.caption}</p>
      <p className="post__tags">{post.tags.map((t) => `#${t}`).join(' ')}</p>
    </div>
  )
}

/** Phone feed item: header, photos, like, caption. */
export default function GalleryPost({ post }) {
  return (
    <article className="post" id={`post-${post.id}`}>
      <Head />
      <Carousel post={post} />
      <Meta post={post} />
    </article>
  )
}

/** Laptop window: photo on the left, details on the right. */
export function PostWindow({ post }) {
  return (
    <div className="pwindow">
      <Carousel post={post} />
      <div className="pwindow__side"><Head /><Meta post={post} /></div>
    </div>
  )
}
