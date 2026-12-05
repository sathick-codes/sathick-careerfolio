import { useState } from 'react'
import { FileText, Github, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react'
import { contact } from '../data/contact'

const WA = '916381032845' // WhatsApp number, country code first, digits only

export default function ContactSection() {
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [msg, setMsg] = useState('')
  const body = `${msg}${name ? `\n\n${name}` : ''}`
  const mail = `mailto:${contact.email}?subject=${encodeURIComponent(subject || 'Hello Sathick')}&body=${encodeURIComponent(body)}`
  const chat = `https://wa.me/${WA}?text=${encodeURIComponent(`${subject ? subject + '\n' : ''}${body}`)}`
  return (
    <div className="contact">
      <div className="contact__info">
        <p className="kicker">Contact</p>
        <h2>Reach out, or hire me</h2>
        <p className="muted">Open to internships, research work and engineering projects in aerospace, CAD/CAE and prototyping.</p>
        <ul className="contact__list">
          <li><a href={contact.phoneHref}><Phone size={20} /><span><small>Phone</small>{contact.phone}</span></a></li>
          <li><a href={`mailto:${contact.email}`}><Mail size={20} /><span><small>Email</small>{contact.email}</span></a></li>
          <li><a href={contact.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} /><span><small>LinkedIn</small>{contact.linkedinLabel}</span></a></li>
          <li><a href={contact.github} target="_blank" rel="noreferrer"><Github size={20} /><span><small>GitHub</small>{contact.githubLabel}</span></a></li>
          <li><a href={contact.resume} target="_blank" rel="noreferrer"><FileText size={20} /><span><small>Resume</small>View document</span></a></li>
        </ul>
      </div>
      <div className="contact__form">
        <h3>You can message here</h3>
        <p className="contact__quote">“Every great build begins with a simple hello.”</p>
        <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Name" /></label>
        <label>Subject<input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" /></label>
        <label>Message<textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={5} placeholder="Type your message" /></label>
        <div className="contact__actions">
          <a className="btn btn--primary" href={mail}><Mail size={17} /> Mail me</a>
          <a className="btn btn--wa" href={chat} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Chat with me</a>
        </div>
      </div>
    </div>
  )
}
