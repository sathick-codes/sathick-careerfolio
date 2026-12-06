import { cloneElement, useEffect, useRef, useState } from 'react'

/**
 * Slow endless right-to-left drift that the visitor can also drag left/right (mouse drag, touch swipe, trackpad).
 * Loops only when the content is wider than the row, otherwise it stays still.
 */
export default function Marquee({ children, speed = 0.45, reverse = false, alwaysLoop = false }) {
  const items = Array.isArray(children) ? children : [children]
  const box = useRef(null)
  const set = useRef(null)
  const [loop, setLoop] = useState(false)
  const st = useRef({ pos: 0, user: false, timer: 0, down: false, x: 0, sl: 0, moved: 0 })

  useEffect(() => {
    const m = () => {
      if (!box.current || !set.current) return
      const need = alwaysLoop || set.current.scrollWidth > box.current.clientWidth + 6
      setLoop((prev) => (prev === need ? prev : need))
    }
    m()
    const ro = new ResizeObserver(m)
    ro.observe(box.current); ro.observe(set.current)
    return () => ro.disconnect()
  }, [items.length])

  useEffect(() => {
    const el = box.current
    if (!loop || !el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const w = () => set.current.offsetWidth
    el.scrollLeft = w()
    st.current.pos = el.scrollLeft
    let raf
    const tick = () => {
      const s = st.current, W = w()
      if (s.user || s.down) s.pos = el.scrollLeft
      else if (!reduce) { s.pos += reverse ? -speed : speed; el.scrollLeft = s.pos }
      if (W > 0) {
        if (el.scrollLeft < W * 0.5) { el.scrollLeft += W; s.pos = el.scrollLeft }
        else if (el.scrollLeft >= W * 1.5 + 1) { el.scrollLeft -= W; s.pos = el.scrollLeft }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [loop, speed, reverse])

  const touch = () => {
    const s = st.current
    s.user = true
    clearTimeout(s.timer)
    s.timer = setTimeout(() => { s.user = false }, 1600)
  }
  const down = (e) => {
    if (e.pointerType !== 'mouse') return
    const s = st.current
    s.down = true; s.x = e.clientX; s.sl = box.current.scrollLeft; s.moved = 0; s.id = e.pointerId; s.cap = false
  }
  const move = (e) => {
    const s = st.current
    if (!s.down) return
    const dx = e.clientX - s.x
    s.moved = Math.max(s.moved, Math.abs(dx))
    if (s.moved > 5 && !s.cap) { s.cap = true; box.current.setPointerCapture?.(s.id) }
    if (s.moved > 5) box.current.scrollLeft = s.sl - dx
  }
  const up = () => { const s = st.current; if (s.down) { s.down = false; touch() } }
  const click = (e) => { if (st.current.moved > 6) { e.preventDefault(); e.stopPropagation(); st.current.moved = 0 } }

  return (
    <div
      ref={box}
      className={`marquee ${loop ? '' : 'marquee--static'}`}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      onTouchStart={touch} onTouchMove={touch} onWheel={touch} onClickCapture={click}
    >
      <div className="marquee__track">
        <div className="marquee__set" ref={set}>{items}</div>
        {loop && <div className="marquee__set" aria-hidden="true">{items.map((n, i) => cloneElement(n, { key: `b${i}` }))}</div>}
        {loop && <div className="marquee__set" aria-hidden="true">{items.map((n, i) => cloneElement(n, { key: `c${i}` }))}</div>}
      </div>
    </div>
  )
}
