import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { GearPair, meshB } from './Gears'
import { personal } from '../data/personal'

export const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Connect' },
]

/** Phone menu gear: turns slowly all the time, spins fast when tapped. */
function NavGear({ boost }) {
  const a = useRef(null), b = useRef(null)
  useEffect(() => {
    let raf, ang = 0, speed = 0, last = performance.now()
    const tick = (t) => {
      const dt = (t - last) / 1000; last = t
      speed = Math.max(0, speed - 900 * dt)
      if (boost.current) { speed = 720; boost.current = false }
      ang += (22 + speed) * dt
      if (a.current) a.current.style.transform = `rotate(${ang}deg)`
      if (b.current) b.current.style.transform = `rotate(${meshB(ang)}deg)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [boost])
  return <GearPair size={44} refA={a} refB={b} />
}

export default function Navbar() {
  const boost = useRef(false)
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
        </nav>

        <button
          className={`nav__gear ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => { boost.current = true; setOpen((o) => !o) }}
        >
          <NavGear boost={boost} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" className="nav__sheet" aria-label="Mobile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ul>
              {navItems.map((n, i) => (
                <motion.li key={n.to} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * i + 0.1 }}>
                  {n.hash ? (
                    <Link to={n.to} className={`nav__sheetlink ${onContact ? 'is-active' : ''}`}>{n.label}</Link>
                  ) : (
                    <NavLink to={n.to} end={n.end} className={({ isActive }) => `nav__sheetlink ${isActive && !(n.end && onContact) ? 'is-active' : ''}`}>
                      
                      {n.label}
                    </NavLink>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
