import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, MessageCircle } from 'lucide-react'
import PageShell from '../components/PageShell'
import { ContactList } from '../components/ContactSection'
import { PageHead } from '../components/ui'
import { contact } from '../data/contact'

const WA = '916381032845'
const works = ['CAD', 'Simulation', 'Portfolio']

export default function Contact() {
  const [params] = useSearchParams()
  const [mode, setMode] = useState(params.get('mode') === 'hire' ? 'hire' : 'connect') // connect | hire
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [work, setWork] = useState(works.includes(params.get('work')) ? params.get('work') : 'CAD')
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
            {hire ? (
              <>
                <h3>I can do these works</h3>
                <p className="contact__quote">CAD modelling, simulation studies and portfolio design with development. Pick one and tell me about it.</p>
              </>
            ) : (
              <>
                <h3>You can message here</h3>
                <p className="contact__quote">“Every great build begins with a simple hello.”</p>
              </>
            )}
            <input aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Type your good name" />
            {hire ? (
              <div className="works" role="group" aria-label="Work">
                {works.map((w) => <button type="button" key={w} className={`chipbtn ${work === w ? 'is-on' : ''}`} onClick={() => setWork(w)}>{w}</button>)}
              </div>
            ) : (
              <input aria-label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What is the subject?" />
            )}
            <textarea aria-label="Message" value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} placeholder={hire ? `Tell me what you need in ${work.toLowerCase()}` : 'Can you brief a little more?'} />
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
