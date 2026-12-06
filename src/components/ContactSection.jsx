import { Link } from 'react-router-dom'
import { ArrowRight, FileText, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { contact } from '../data/contact'

export function ContactList() {
  return (
    <ul className="contact__list">
      <li><a href={contact.phoneHref}><Phone size={20} /><span><small>Phone</small>{contact.phone}</span></a></li>
      <li><a href={`mailto:${contact.email}`}><Mail size={20} /><span><small>Email</small>{contact.email}</span></a></li>
      <li><a href={contact.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} /><span><small>LinkedIn</small>{contact.linkedinLabel}</span></a></li>
      <li><a href={contact.github} target="_blank" rel="noreferrer"><Github size={20} /><span><small>GitHub</small>{contact.githubLabel}</span></a></li>
      <li><a href={contact.resume} target="_blank" rel="noreferrer"><FileText size={20} /><span><small>Resume</small>View document</span></a></li>
    </ul>
  )
}

/** Short contact block for the bottom of the home page. */
export default function ContactSection() {
  return (
    <div className="contact contact--home">
      <div className="contact__info">
        <p className="kicker">Connect</p>
        <h2>Reach out, or hire me</h2>
        <p className="muted">Open to internships, research work and engineering projects in aerospace, CAD/CAE and prototyping.</p>
        <Link className="btn btn--primary" to="/contact" style={{ marginTop: 10 }}>Connect me <ArrowRight size={17} /></Link>
      </div>
      <ContactList />
    </div>
  )
}
