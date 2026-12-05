import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { GearPair } from './Gears'
import { personal } from '../data/personal'

export const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc) }
  }, [open])

  return (
    <header className={`nav ${solid || open ? 'nav--solid' : ''}`}>
      <div className="nav__inner">
        <Link to="/" className="nav__brand" aria-label="Sathick A.S — home">
          <img src="/assets/logos/mainlogo.webp" alt="" width="34" height="34" />
          <span>{personal.name}</span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {navItems.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <button
          className={`nav__gear ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <GearPair size={44} angle={open ? 270 : 0} transition="transform .75s cubic-bezier(.65,0,.25,1)" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" className="nav__sheet" aria-label="Mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ul>
              {navItems.map((n, i) => (
                <motion.li key={n.to} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * i + 0.1 }}>
                  <NavLink to={n.to} end={n.end} className={({ isActive }) => `nav__sheetlink ${isActive ? 'is-active' : ''}`}>
                    <span className="nav__idx">{String(i + 1).padStart(2, '0')}</span>
                    {n.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
