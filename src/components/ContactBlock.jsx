import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail, Phone, FileText, ArrowRight } from 'lucide-react'
import { contact } from '../data/contact'

export default function ContactBlock({ compact = false }) {
  return (
    <div className={`contactgrid ${compact ? 'contactgrid--compact' : ''}`}>
      <a className="ccard" href={`mailto:${contact.email}`}><Mail size={22} /><span className="ccard__l">Email</span><span className="ccard__v">{contact.email}</span></a>
      <a className="ccard" href={contact.phoneHref}><Phone size={22} /><span className="ccard__l">Phone</span><span className="ccard__v">{contact.phone}</span></a>
      <a className="ccard" href={contact.linkedin} target="_blank" rel="noreferrer"><Linkedin size={22} /><span className="ccard__l">LinkedIn</span><span className="ccard__v">{contact.linkedinLabel}</span></a>
      <a className="ccard" href={contact.github} target="_blank" rel="noreferrer"><Github size={22} /><span className="ccard__l">GitHub</span><span className="ccard__v">{contact.githubLabel}</span></a>
      {!compact && (
        <>
          <a className="ccard" href={contact.resume} target="_blank" rel="noreferrer"><FileText size={22} /><span className="ccard__l">Resume</span><span className="ccard__v">View / download PDF</span></a>
          <a className="ccard" href={contact.careerfolio} target="_blank" rel="noreferrer"><ArrowRight size={22} /><span className="ccard__l">Earlier portfolio</span><span className="ccard__v">{contact.careerfolioLabel}</span></a>
        </>
      )}
    </div>
  )
}
