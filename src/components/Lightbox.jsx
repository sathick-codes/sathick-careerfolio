import { useCallback, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/** Full-size image viewer. items: [{src, title, subtitle?, body?}] */
export default function Lightbox({ items, index, onIndex, onClose }) {
  const it = items[index]
  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex])
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex])
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [prev, next, onClose])
  if (!it) return null
  return createPortal(
    <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={it.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <button className="iconbtn lightbox__x" onClick={onClose} aria-label="Close viewer"><X size={20} /></button>
      {items.length > 1 && (
        <>
          <button className="iconbtn lightbox__nav lightbox__nav--l" onClick={(e) => { e.stopPropagation(); prev() }} aria-label="Previous"><ChevronLeft size={24} /></button>
          <button className="iconbtn lightbox__nav lightbox__nav--r" onClick={(e) => { e.stopPropagation(); next() }} aria-label="Next"><ChevronRight size={24} /></button>
        </>
      )}
      <motion.figure key={it.src} className="lightbox__fig" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }} onClick={(e) => e.stopPropagation()}>
        <img src={it.src} alt={it.title} />
        <figcaption>
          <strong>{it.title}</strong>
          {it.subtitle && <span>{it.subtitle}</span>}
          {it.body && <p>{it.body}</p>}
          {it.extra}
          <em>{index + 1} / {items.length}</em>
        </figcaption>
      </motion.figure>
    </motion.div>,
    document.body,
  )
}
