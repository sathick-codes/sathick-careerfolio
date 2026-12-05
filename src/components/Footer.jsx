import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail } from 'lucide-react'
import { contact } from '../data/contact'
import { personal } from '../data/personal'
import { navItems } from './Navbar'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div>
          <strong className="footer__name">{personal.name}</strong>
          <p>{personal.tagline} · B.S. Abdur Rahman Crescent Institute</p>
        </div>
        <nav aria-label="Footer" className="footer__nav">
          {navItems.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
        </nav>
        <div className="footer__social">
          <a href={`mailto:${contact.email}`} aria-label="Email"><Mail size={18} /></a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
        </div>
      </div>
      <p className="footer__copy">© 2026 {personal.name} &nbsp;|&nbsp; Last updated: {personal.lastUpdated}</p>
    </footer>
  )
}
