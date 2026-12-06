import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'

export function PageHead({ kicker, title, lead, children, small }) {
  return (
    <header className={`pagehead wrap ${small ? 'pagehead--sm' : ''}`}>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </header>
  )
}

export function SectionTitle({ kicker, title, to, linkLabel = 'View all' }) {
  return (
    <div className="sectitle">
      <div>
        {kicker && <p className="kicker">{kicker}</p>}
        <h2>{title}</h2>
      </div>
      {to && <Link className="textlink" to={to}>{linkLabel} <ArrowRight size={16} /></Link>}
    </div>
  )
}

export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </M>
  )
}

export function Chip({ to, children, tone }) {
  const cls = `chip ${tone ? 'chip--' + tone : ''}`
  return to ? <Link to={to} className={`${cls} chip--link`}>{children}</Link> : <span className={cls}>{children}</span>
}

export function Modal({ onClose, children, label, wide }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc) }
  }, [onClose])
  return (
    <motion.div className="modal" role="dialog" aria-modal="true" aria-label={label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className={`modal__card ${wide ? 'modal__card--wide' : ''}`} initial={{ y: 40, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 280 }} onClick={(e) => e.stopPropagation()}>
        <button className="iconbtn modal__x" onClick={onClose} aria-label="Close"><X size={18} /></button>
        {children}
      </motion.div>
    </motion.div>
  )
}
