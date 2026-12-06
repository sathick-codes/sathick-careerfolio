import { useState } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import PageShell from '../components/PageShell'
import { ContactList } from '../components/ContactSection'
import { PageHead } from '../components/ui'
import { contact } from '../data/contact'

const WA = '916381032845'
const works = ['CAD', 'Simulation', 'Portfolio']

export default function Contact() {
  const [mode, setMode] = useState('connect') // connect | hire
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [work, setWork] = useState('CAD')
  const [msg, setMsg] = useState('')

  const hire = mode === 'hire'
  const sub = hire ? `Hire request: ${work}` : subject || 'Hello Sathick'
  const body = `${msg}${name ? `\n\n${name}` : ''}`
  const mail = `mailto:${contact.email}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`
  const chat = `https://wa.me/${WA}?text=${encodeURIComponent(`${sub}\n${body}`)}`

  return (
    <PageShell title="Connect">
      <PageHead kicker="Connect" title="Let’s build something together" />
      <section className="wrap contactpage">
        <div><ContactList /></div>
        <div className="contactpane">
          <div className="bubbles" role="tablist" aria-label="Choose">
            <button role="tab" aria-selected={!hire} className={`cbubble ${!hire ? 'is-on' : ''}`} onClick={() => setMode('connect')}>Connect me</button>
            <button role="tab" aria-selected={hire} className={`cbubble ${hire ? 'is-on' : ''}`} onClick={() => setMode('hire')}>Hire me</button>
          </div>
          <div className="contact__form">
            <h3>{hire ? 'Tell me what you need' : 'You can message here'}</h3>
            <p className="contact__quote">{hire ? '“Good work starts with a clear brief.”' : '“Every great build begins with a simple hello.”'}</p>
            <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Name" /></label>
            {hire ? (
              <fieldset className="works">
                <legend>Work</legend>
                {works.map((w) => <button type="button" key={w} className={`chipbtn ${work === w ? 'is-on' : ''}`} onClick={() => setWork(w)}>{w}</button>)}
              </fieldset>
            ) : (
              <label>Subject<input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" /></label>
            )}
            <label>{hire ? `About your ${work.toLowerCase()} work` : 'Message'}<textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={5} placeholder={hire ? 'Write a little about it' : 'Type your message'} /></label>
            <div className="contact__actions">
              <a className="btn btn--primary" href={mail}><Mail size={17} /> Mail me</a>
              <a className="btn btn--wa" href={chat} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Chat with me</a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
