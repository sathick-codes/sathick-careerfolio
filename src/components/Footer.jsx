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
          <p>{personal.tagline}</p>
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
      <figure className="quote">
        <blockquote>A scientific mind does not fear the unknown;<br />It hunts it, studies it, and eventually understands it.</blockquote>
        <figcaption>- Dr. A. P. J. Abdul Kalam</figcaption>
      </figure>
      <div className="footer__copy wrap">
        <span>© 2026 {personal.name}</span>
        <span>Last updated: {personal.lastUpdated}</span>
        <span>Chennai, India</span>
      </div>
    </footer>
  )
}
