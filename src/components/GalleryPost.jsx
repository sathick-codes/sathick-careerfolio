import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react'
import { personal } from '../data/personal'
import { BASE_LIKES, galleryPath } from '../data/gallery'

/** Instagram style post: avatar + name, swipeable photos with dots, like button, caption. */
export default function GalleryPost({ post }) {
  const track = useRef(null)
  const [i, setI] = useState(0)
  const key = `like:${post.id}`
  const [liked, setLiked] = useState(false)
  useEffect(() => { try { setLiked(localStorage.getItem(key) === '1') } catch { /* private mode */ } }, [key])
  const toggle = () => {
    const n = !liked
    setLiked(n)
    try { localStorage.setItem(key, n ? '1' : '0') } catch { /* ignore */ }
  }
  const onScroll = () => {
    const el = track.current
    if (el) setI(Math.round(el.scrollLeft / el.clientWidth))
  }
  const go = (d) => {
    const el = track.current
    el.scrollTo({ left: Math.max(0, Math.min(post.images.length - 1, i + d)) * el.clientWidth, behavior: 'smooth' })
  }
  return (
    <article className="post">
      <header className="post__head">
        <img src="/favicon.png" alt="" width="40" height="40" />
        <strong>{personal.name}</strong>
      </header>
      <div className="post__media">
        <div className="post__track" ref={track} onScroll={onScroll}>
          {post.images.map((f, k) => (
            <div className="post__slide" key={f}><img src={galleryPath(f)} alt={`${post.caption} (${k + 1} of ${post.images.length})`} loading={k < 2 ? 'eager' : 'lazy'} decoding="async" draggable="false" /></div>
          ))}
        </div>
        {post.images.length > 1 && (
          <>
            {i > 0 && <button className="post__nav post__nav--l" onClick={() => go(-1)} aria-label="Previous photo"><ChevronLeft size={20} /></button>}
            {i < post.images.length - 1 && <button className="post__nav post__nav--r" onClick={() => go(1)} aria-label="Next photo"><ChevronRight size={20} /></button>}
            <span className="post__count">{i + 1}/{post.images.length}</span>
          </>
        )}
      </div>
      {post.images.length > 1 && (
        <div className="post__dots" aria-hidden="true">{post.images.map((f, k) => <span key={f} className={k === i ? 'is-on' : ''} />)}</div>
      )}
      <div className="post__body">
        <button className={`post__like ${liked ? 'is-on' : ''}`} onClick={toggle} aria-pressed={liked} aria-label={liked ? 'Unlike' : 'Like'}>
          <Heart size={26} fill={liked ? 'currentColor' : 'none'} />
        </button>
        <p className="post__likes"><b>{BASE_LIKES + (liked ? 1 : 0)} likes</b></p>
        <p className="post__cap"><b>{personal.name}</b> {post.caption}</p>
        <p className="post__tags">{post.tags.map((t) => `#${t}`).join(' ')}</p>
      </div>
    </article>
  )
}
