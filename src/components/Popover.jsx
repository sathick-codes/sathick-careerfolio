import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * iOS style floating window. Opens beside / over the tapped item, inside the page flow:
 * no overlay, no blur on the page, no scroll lock.
 * rect = {x,y,w,h} of the tapped item relative to the host (position: relative) element.
 * onMaximize (optional) adds the green control.
 */
export default function Popover({ rect, width, onClose, onMaximize, children, label, maxW = 460 }) {
  const ref = useRef(null)
  const [h, setH] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 350)
    const esc = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => { clearTimeout(t); window.removeEventListener('keydown', esc) }
  }, [onClose])
  useEffect(() => { if (ref.current) setH(ref.current.offsetHeight) })

  const mobile = width < 620
  const w = mobile ? width - 16 : Math.min(maxW, width - 16)
  let left
  if (mobile) left = 8
  else {
    const cx = rect.x + rect.w / 2
    // open on the left of the item when it sits on the right half, otherwise on its right; overlap a little
    left = cx > width / 2 ? rect.x - w + Math.min(40, rect.w * 0.4) : rect.x + rect.w - Math.min(40, rect.w * 0.4)
    left = Math.max(8, Math.min(left, width - w - 8))
  }
  const top = Math.max(0, rect.y + (mobile ? 6 : -8))
  return (
    <div ref={ref} className="pop" role="dialog" aria-label={label} style={{ left, top, width: w }}>
      <div className="pop__bar">
        <button className="dot dot--red" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2.2 2.2l5.6 5.6M7.8 2.2L2.2 7.8" /></svg>
        </button>
        {onMaximize && (
          <button className="dot dot--green" onClick={onMaximize} aria-label="Open full page">
            <svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1.8" y="3.4" width="5.2" height="5" /><path d="M3.6 3.4V1.6h4.8v4.8H7" /></svg>
          </button>
        )}
      </div>
      <div className="pop__body">{children}</div>
    </div>
  )
}
