import { useEffect, useRef } from 'react'
import { GearPair, gearBox, meshB } from './Gears'
import { useFinePointer, useReducedMotion } from '../hooks/useMedia'

/** Desktop-only cursor: two meshed gears that turn as the pointer travels. */
export default function GearCursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const wrap = useRef(null)
  const gA = useRef(null)
  const gB = useRef(null)

  useEffect(() => {
    if (!fine) return
    document.documentElement.classList.add('gear-cursor')
    const el = wrap.current
    const s = { x: -100, y: -100, tx: -100, ty: -100, ang: 0, scale: 1, tscale: 1, seen: false }
    let raf
    const move = (e) => {
      if (!s.seen) { s.x = e.clientX; s.y = e.clientY; s.seen = true; el.style.opacity = 1 }
      s.tx = e.clientX; s.ty = e.clientY
      const t = e.target
      const hot = t && t.closest && t.closest('a,button,[role="button"],input,textarea,summary,.zoomcard')
      s.tscale = hot ? 1.5 : 1
    }
    const leave = () => (el.style.opacity = 0)
    const enter = () => s.seen && (el.style.opacity = 1)
    const down = () => (s.tscale = 0.8)
    const up = () => (s.tscale = 1.2)
    const tick = () => {
      const k = reduce ? 1 : 0.28
      const px = s.x, py = s.y
      s.x += (s.tx - s.x) * k
      s.y += (s.ty - s.y) * k
      s.scale += (s.tscale - s.scale) * 0.2
      s.ang += Math.hypot(s.x - px, s.y - py) * 2.2
      el.style.transform = `translate3d(${s.x}px,${s.y}px,0) scale(${s.scale})`
      if (gA.current) gA.current.style.transform = `rotate(${s.ang}deg)`
      if (gB.current) gB.current.style.transform = `rotate(${meshB(s.ang)}deg)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    document.addEventListener('pointerenter', enter)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    raf = requestAnimationFrame(tick)
    return () => {
      document.documentElement.classList.remove('gear-cursor')
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('pointerenter', enter)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [fine, reduce])

  if (!fine) return null
  // The big gear's centre sits on the pointer; the small gear is meshed to its upper right.
  const b = gearBox(46)
  return (
    <div ref={wrap} className="gear-cursor-el" aria-hidden="true">
      <div className="gear-cursor-inner" style={{ transform: `translate(${-b.ox}px, ${-b.oy}px)` }}>
        <GearPair size={46} refA={gA} refB={gB} />
      </div>
    </div>
  )
}
