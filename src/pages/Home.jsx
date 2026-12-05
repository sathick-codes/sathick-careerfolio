import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'
import PageShell from '../components/PageShell'
import HeroHolo from '../components/HeroHolo'
import ContactSection from '../components/ContactSection'
import { Reveal, SectionTitle } from '../components/ui'
import { personal } from '../data/personal'
import { contact } from '../data/contact'
import { previewSkills } from '../data/skills'
import { experience } from '../data/experience'
import { education } from '../data/education'
import { projects, featuredProjects } from '../data/projects'
import { certificates } from '../data/certificates'

const internships = experience.filter((e) => e.id !== 'asme').length

export default function Home() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash === '#contact') {
      const t = setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 500)
      return () => clearTimeout(t)
    }
  }, [hash])
  const recent = experience[0]
  const study = education[0]
  const stats = [
    { value: '9.26', label: 'CGPA' },
    { value: internships, label: 'Internship experience' },
    { value: projects.length, label: 'Projects' },
    { value: certificates.length, label: 'Certifications' },
  ]
  return (
    <PageShell title="" className="home">
      <section className="hero wrap">
        <div className="hero__text">
          <p className="kicker kicker--pulse">Hello, I’m</p>
          <h1 className="hero__name">{personal.name}</h1>
          <p className="hero__role">{personal.tagline}</p>
          <ul className="hero__tags" aria-label="Focus areas">
            {personal.roles.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <p className="hero__lead">{personal.intro}</p>
          <div className="hero__cta">
            <Link className="btn btn--primary" to="/projects">View projects <ArrowRight size={18} /></Link>
            <Link className="btn" to="/#contact">Contact me</Link>
            <a className="btn btn--ghost" href={contact.resume} target="_blank" rel="noreferrer"><FileText size={17} /> Resume</a>
          </div>
        </div>
        <div className="hero__visual"><HeroHolo /></div>
      </section>

      <section className="wrap section">
        <Reveal>
          <div className="intro">
            <div>
              <p className="kicker">Profile</p>
              <h2>Precision, simulation and building things that work.</h2>
              <p>{personal.summary}</p>
              <Link className="textlink" to="/about">More about me <ArrowRight size={16} /></Link>
            </div>
            <ul className="stats">
              {stats.map((h) => (
                <li key={h.label}><strong>{h.value}</strong><span>{h.label}</span></li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="wrap section">
        <Reveal>
          <SectionTitle kicker="Skills" title="Core skills" to="/skills" linkLabel="View more" />
          <ul className="bars">
            {previewSkills.map((s) => (
              <li key={s.id}>
                <Link to={`/skills?skill=${s.id}`}>
                  <span className="bars__top"><span>{s.name}</span></span>
                  <span className="bars__track"><span className="bars__fill" style={{ '--p': `${s.pct}%` }} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="wrap section">
        <Reveal>
          <SectionTitle kicker="Projects" title="Highlighted projects" />
          <ul className="cards3 cards3--two">
            {featuredProjects.map((p, i) => (
              <li key={p.id}>
                <Link to={`/projects/${p.id}`} className="pcard" style={{ '--fd': `${6 + i}s`, '--fl': `${-i * 1.5}s` }}>
                  <span className="pcard__img"><img src={p.cover} alt={`${p.title} cover`} loading="lazy" decoding="async" /></span>
                  <span className="pcard__body">
                    <span className="pcard__cat">{p.category}</span>
                    <h3>{p.title}</h3>
                    <p>{p.short}</p>
                    <span className="pcard__foot"><span className="status">{p.status}</span><span className="pcard__more">View details <ArrowRight size={15} /></span></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="center" style={{ marginTop: 26 }}><Link className="btn" to="/projects">View more <ArrowRight size={17} /></Link></div>
        </Reveal>
      </section>

      <section className="wrap section">
        <Reveal>
          <div className="duo">
            <div className="duo__col">
              <SectionTitle kicker="Journey" title="Experience" to="/experience" linkLabel="View more" />
              <ol className="timeline">
                <li>
                  <Link to="/experience" state={{ open: recent.id }}>
                    <time>{recent.duration}</time>
                    <h3>{recent.role}</h3>
                    <p className="tl__org">{recent.org}</p>
                    <p>{recent.summary}</p>
                  </Link>
                </li>
              </ol>
            </div>
            <div className="duo__col">
              <SectionTitle kicker="Journey" title="Education" to="/experience#education" linkLabel="View more" />
              <ol className="timeline">
                <li>
                  <Link to="/experience#education">
                    <time>{study.duration}</time>
                    <h3>{study.degree}</h3>
                    <p className="tl__org">{study.institution}</p>
                    <p>{study.detail}</p>
                  </Link>
                </li>
              </ol>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="wrap section section--last" id="contact">
        <Reveal><ContactSection /></Reveal>
      </section>
    </PageShell>
  )
}
