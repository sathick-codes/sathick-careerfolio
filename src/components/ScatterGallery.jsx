import { useMemo, useRef } from 'react'
import { useWidth } from '../hooks/useSize'
import ZoomCard from './ZoomCard'

const mulberry = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

/**
 * Randomly scattered, never-overlapping tiles: each image gets its own grid cell and a random
 * size/offset inside it, so there is always breathing room. Order is shuffled once per visit.
 */
export default function ScatterGallery({ items, onOpen }) {
  const [ref, W] = useWidth()
  const seed = useRef(Math.floor(Math.random() * 1e9))
  const mobile = W > 0 && W < 640
  const cols = !W ? 1 : mobile ? 2 : Math.max(3, Math.min(6, Math.floor(W / 230)))
  const cell = W / cols
  const cellH = Math.round(cell * (mobile ? 1.12 : 1.02))
  const rows = Math.ceil(items.length / cols)

  const layout = useMemo(() => {
    if (!W) return []
    const rand = mulberry(seed.current)
    const order = items.map((_, i) => i)
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]] }
    const pad = mobile ? 8 : 14
    return order.map((itemIdx, slot) => {
      const it = items[itemIdx]
      const col = slot % cols, row = Math.floor(slot / cols)
      const bw = cell - pad * 2, bh = cellH - pad * 2
      const f = 0.74 + rand() * 0.26
      const ar = it.w / it.h
      let w = bw * f, h = w / ar
      if (h > bh * f) { h = bh * f; w = h * ar }
      w = Math.round(w); h = Math.round(h)
      const x = col * cell + pad + rand() * (bw - w)
      const y = row * cellH + pad + rand() * (bh - h)
      const ox = cols === 1 ? 0.5 : col / (cols - 1)
      const oy = rows === 1 ? 0.5 : Math.min(1, row / Math.max(1, rows - 1)) * 0.6
      return { it, itemIdx, w, h, x: Math.round(x), y: Math.round(y), ox, oy, delay: -rand() * 8, dur: 6 + rand() * 4, amp: 4 + rand() * 4 }
    })
  }, [W, cols, cell, cellH, items, mobile, rows])

  const z = Math.max(1.6, Math.min(3, (W - 8) / (cell * 0.95)))
  return (
    <div ref={ref} className="scatter" style={{ height: rows * cellH }}>
      {layout.map((l) => (
        <div key={l.it.file} className="scatter__slot" style={{ left: l.x, top: l.y }}>
          <ZoomCard src={l.it.src} title={l.it.title} w={l.w} h={l.h} ox={l.ox} oy={l.oy} z={Math.min(3, z)} delay={l.delay} dur={l.dur} amp={l.amp} fit="cover" onOpen={() => onOpen(l.itemIdx)} />
        </div>
      ))}
    </div>
  )
}
