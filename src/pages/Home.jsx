import { Link } from 'react-router-dom'
import { ArrowRight, Award, FileText, FolderKanban, GraduationCap, Image, Layers, Briefcase, User, Cpu } from 'lucide-react'
import PageShell from '../components/PageShell'
import HeroHolo from '../components/HeroHolo'
import ContactBlock from '../components/ContactBlock'
import { Reveal, SectionTitle } from '../components/ui'
import { personal } from '../data/personal'
import { contact } from '../data/contact'
import { previewSkills } from '../data/skills'
import { experience } from '../data/experience'
import { education, learning } from '../data/education'
import { projects } from '../data/projects'

const tiles = [
  { to: '/about', icon: User, title: 'About', text: 'Background, interests and goals' },
  { to: '/projects', icon: FolderKanban, title: 'Projects', text: `${projects.length} engineering projects with CAD, analysis and prototypes` },
  { to: '/skills', icon: Cpu, title: 'Skills', text: 'Interactive map of tools and strengths' },
  { to: '/gallery', icon: Image, title: 'Gallery', text: 'Moments from events, teams and travels' },
  { to: '/certifications', icon: Award, title: 'Certifications', text: '21 awards, courses and internships' },
  { to: '/experience', icon: Briefcase, title: 'Experience', text: 'Internships, leadership and education' },
]

export default function Home() {
  const expTop = experience.slice(0, 4)
  return (
    <PageShell title="" className="home">
      {/* HERO */}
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
            <Link className="btn" to="/contact">Contact me</Link>
            <a className="btn btn--ghost" href={contact.resume} target="_blank" rel="noreferrer"><FileText size={17} /> Resume</a>
          </div>
        </div>
        <div className="hero__visual"><HeroHolo /></div>
      </section>

      {/* INTRO + HIGHLIGHTS */}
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
              {personal.highlights.map((h) => (
                <li key={h.label}>
                  <strong>{h.value}</strong>
                  <span>{h.label}</span>
                  <small>{h.note}</small>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* SKILL PREVIEW (names + % only) */}
      <section className="wrap section">
        <Reveal>
          <SectionTitle kicker="Skills" title="Core strengths" to="/skills" linkLabel="Explore all skills" />
          <ul className="bars">
            {previewSkills.map((s) => (
              <li key={s.id}>
                <Link to={`/skills?skill=${s.id}`}>
                  <span className="bars__top"><span>{s.name}</span><b>{s.pct}%</b></span>
                  <span className="bars__track"><span className="bars__fill" style={{ '--p': `${s.pct}%` }} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* EXPLORE */}
      <section className="wrap section">
        <Reveal>
          <SectionTitle kicker="Explore" title="Every section has its own page" />
          <div className="tiles">
            {tiles.map((t) => (
              <Link key={t.to} to={t.to} className="tile">
                <t.icon size={24} />
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <ArrowRight className="tile__go" size={18} />
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* EXPERIENCE | EDUCATION */}
      <section className="wrap section">
        <Reveal>
          <div className="duo">
            <div className="duo__col">
              <SectionTitle kicker="Journey" title="Experience" to="/experience" linkLabel="All experience" />
              <ol className="timeline">
                {expTop.map((e) => (
                  <li key={e.id}>
                    <Link to="/experience" state={{ open: e.id }}>
                      <time>{e.duration}</time>
                      <h3>{e.role}</h3>
                      <p className="tl__org">{e.org}</p>
                      <p>{e.summary}</p>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
            <div className="duo__col">
              <SectionTitle kicker="Journey" title="Education" to="/experience#education" linkLabel="Education details" />
              <ol className="timeline">
                {education.map((e) => (
                  <li key={e.id}>
                    <Link to="/experience#education">
                      <time>{e.duration}</time>
                      <h3>{e.degree}</h3>
                      <p className="tl__org">{e.institution}</p>
                      <p>{e.detail}</p>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/certifications">
                    <time>{learning.duration}</time>
                    <h3>{learning.institution}</h3>
                    <p className="tl__org">{learning.degree}</p>
                    <p>{learning.detail}</p>
                  </Link>
                </li>
                <li>
                  <Link to="/about">
                    <time>Languages</time>
                    <h3>{personal.languages.join(' · ')}</h3>
                    <p className="tl__org">All fluent</p>
                    <p>Fluent in all four languages.</p>
                  </Link>
                </li>
              </ol>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section className="wrap section section--last">
        <Reveal>
          <SectionTitle kicker="Contact" title="Let’s build something together" to="/contact" linkLabel="Contact page" />
          <ContactBlock compact />
        </Reveal>
      </section>
    </PageShell>
  )
}
