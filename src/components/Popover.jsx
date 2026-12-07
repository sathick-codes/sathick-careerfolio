import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

/**
 * iOS style floating window. Opens beside / over the tapped item, inside the page flow:
 * no overlay, no blur on the page, no scroll lock. Tapping outside closes it; scrolling does not.
 * rect = {x,y,w,h} of the tapped item relative to the host (position: relative) element.
 * onMaximize (optional) adds the green control.
 */
export default function Popover({ rect, width, onClose, onMaximize, children, label, maxW = 460, closeRight = false }) {
  const ref = useRef(null)
  const body = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 350)
    const esc = (e) => e.key === 'Escape' && onClose()
    const outside = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose() }
    const t2 = setTimeout(() => document.addEventListener('click', outside, true), 0)
    window.addEventListener('keydown', esc)
    return () => { clearTimeout(t); clearTimeout(t2); document.removeEventListener('click', outside, true); window.removeEventListener('keydown', esc) }
  }, [onClose])

  // line by line reveal, left to right
  useEffect(() => {
    const el = body.current
    if (!el) return
    el.querySelectorAll('p, li, h2, h3, .chips, figure, img, .kicker').forEach((n, i) => {
      n.classList.add('rv')
      n.style.setProperty('--rv', `${Math.min(i, 22) * 70 + 150}ms`)
    })
  }, [children])

  const mobile = width < 620
  const w = mobile ? width - 16 : Math.min(maxW, width - 16)
  let left
  if (mobile) left = 8
  else {
    const cx = rect.x + rect.w / 2
    left = cx > width / 2 ? rect.x - w + Math.min(40, rect.w * 0.4) : rect.x + rect.w - Math.min(40, rect.w * 0.4)
    left = Math.max(8, Math.min(left, width - w - 8))
  }
  const top = Math.max(0, rect.y + (mobile ? 6 : -8))
  return (
    <motion.div
      ref={ref}
      className="pop"
      role="dialog"
      aria-label={label}
      style={{ left, top, width: w, transformOrigin: 'top left' }}
      initial={{ opacity: 0, scale: 0.94, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`pop__bar ${closeRight ? "pop__bar--r" : ""}`}>
        <button className="dot dot--red" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2.2 2.2l5.6 5.6M7.8 2.2L2.2 7.8" /></svg>
        </button>
        {onMaximize && (
          <button className="dot dot--green" onClick={onMaximize} aria-label="Open full page">
            <svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1.8" y="3.4" width="5.2" height="5" /><path d="M3.6 3.4V1.6h4.8v4.8H7" /></svg>
          </button>
        )}
      </div>
      <div className="pop__body" ref={body}>{children}</div>
    </motion.div>
  )
}
