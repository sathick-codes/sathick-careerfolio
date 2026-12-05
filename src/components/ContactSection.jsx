import { useState } from 'react'
import { FileText, Github, Linkedin, Mail, Phone, Send } from 'lucide-react'
import { contact } from '../data/contact'

const ENDPOINT = `https://formsubmit.co/ajax/${contact.email}`

export default function ContactSection() {
  const [state, setState] = useState('idle') // idle | sending | sent | error
  const submit = async (e) => {
    e.preventDefault()
    const f = e.currentTarget
    const data = new FormData(f)
    setState('sending')
    try {
      const r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
          _subject: `Portfolio message from ${data.get('name')}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok || j.success === 'false') throw new Error('failed')
      setState('sent')
      f.reset()
    } catch {
      setState('error')
    }
  }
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
      <form className="contact__form" onSubmit={submit}>
        <label>Your name<input name="name" required autoComplete="name" placeholder="Name" /></label>
        <label>Your email<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
        <label>Message<textarea name="message" required rows={5} placeholder="Type your message here" /></label>
        <button className="btn btn--primary" type="submit" disabled={state === 'sending'}>
          <Send size={17} /> {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {state === 'sent' && <p className="form__ok" role="status">Thank you, your message has been sent.</p>}
        {state === 'error' && <p className="form__err" role="alert">Could not send right now. Please email me directly.</p>}
      </form>
    </div>
  )
}
