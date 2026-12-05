import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { contact } from '../data/contact'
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
  { to: '/#contact', label: 'Contact', hash: true },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { pathname, hash } = useLocation()
  const onContact = pathname === '/' && hash === '#contact'

  useEffect(() => setOpen(false), [pathname, hash])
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
        <Link to="/" className="nav__brand" aria-label="Sathick A.S, home">
          <img src="/favicon.png" alt="Sathick A.S" width="44" height="44" />
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {navItems.map((n) =>
            n.hash ? (
              <Link key={n.to} to={n.to} className={`nav__link ${onContact ? 'is-active' : ''}`}>{n.label}</Link>
            ) : (
              <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `nav__link ${isActive && !(n.end && onContact) ? 'is-active' : ''}`}>
                {n.label}
              </NavLink>
            ),
          )}
          <a className="nav__resume" href={contact.resume} target="_blank" rel="noreferrer"><FileText size={15} /> Resume</a>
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
                  {n.hash ? (
                    <Link to={n.to} className={`nav__sheetlink ${onContact ? 'is-active' : ''}`}><span className="nav__idx">{String(i + 1).padStart(2, '0')}</span>{n.label}</Link>
                  ) : (
                    <NavLink to={n.to} end={n.end} className={({ isActive }) => `nav__sheetlink ${isActive && !(n.end && onContact) ? 'is-active' : ''}`}>
                      <span className="nav__idx">{String(i + 1).padStart(2, '0')}</span>
                      {n.label}
                    </NavLink>
                  )}
                </motion.li>
              ))}
              <li><a className="nav__sheetlink" href={contact.resume} target="_blank" rel="noreferrer"><span className="nav__idx">09</span>Resume</a></li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
