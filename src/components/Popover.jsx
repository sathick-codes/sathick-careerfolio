import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

/**
 * Card that opens next to what was tapped, inside the page flow (no overlay, no blur, no scroll lock).
 * Scrolling outside the card scrolls the page; a tall card scrolls on its own.
 * `anchor` = {x, y} (centre x and bottom y of the tapped item, relative to the container), `width` = container width.
 */
export default function Popover({ anchor, width, onClose, children, label, maxW = 460 }) {
  const ref = useRef(null)
  useEffect(() => { const t = setTimeout(() => ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 350); return () => clearTimeout(t) }, [])
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onClose])
  const w = Math.min(maxW, width - 16)
  const left = Math.max(8, Math.min(anchor.x - w / 2, width - w - 8))
  return (
    <div ref={ref} className="pop" role="dialog" aria-label={label} style={{ left, top: anchor.y + 12, width: w }}>
      <button className="iconbtn pop__x" onClick={onClose} aria-label="Close"><X size={16} /></button>
      <div className="pop__body">{children}</div>
    </div>
  )
}
