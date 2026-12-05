import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/** Counts from 0 to `to` in about 1.8s once visible. */
export function CountUp({ to, decimals = 0, duration = 1800 }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '-40px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!seen) return
    let raf, t0
    const tick = (t) => {
      t0 ??= t
      const k = Math.min(1, (t - t0) / duration)
      setV(to * (1 - Math.pow(1 - k, 3)))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to, duration])
  return <span ref={ref}>{v.toFixed(decimals)}</span>
}

/** Skill bar that fills when it scrolls into view. */
export function Bar({ pct, thin }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '-30px' })
  return (
    <span ref={ref} className={`bars__track ${thin ? 'bars__track--thin' : ''}`}>
      <span className="bars__fill" style={{ width: seen ? `${pct}%` : 0 }} />
    </span>
  )
}
