import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Popover from '../components/Popover'

/** Host helper: attach `ref` to a position:relative wrapper, call open(el, content, opts) on tap. */
export function usePop() {
  const ref = useRef(null)
  const [st, setSt] = useState(null)
  const [W, setW] = useState(900)
  useEffect(() => {
    const on = () => ref.current && setW(ref.current.clientWidth)
    on(); window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  const open = (el, content, opts = {}) => {
    const c = ref.current.getBoundingClientRect(), r = el.getBoundingClientRect()
    setW(c.width)
    setSt({ rect: { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height }, content, opts })
  }
  const openAt = (rect, content, opts = {}) => setSt({ rect, content, opts })
  const close = () => setSt(null)
  const node = (
    <AnimatePresence>
      {st && (
        <Popover key={st.rect.x + ':' + st.rect.y + ':' + (st.opts.label || '')} rect={st.rect} width={W} onClose={close} onMaximize={st.opts.onMaximize} label={st.opts.label} maxW={st.opts.maxW} closeRight={st.opts.closeRight}>
          {st.content}
        </Popover>
      )}
    </AnimatePresence>
  )
  return { ref, open, openAt, close, node, isOpen: !!st, W }
}
