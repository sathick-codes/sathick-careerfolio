import { Link } from 'react-router-dom'
import { ArrowRight, Compass, GraduationCap, Languages, Target, Trophy } from 'lucide-react'
import PageShell from '../components/PageShell'
import { PageHead, Reveal } from '../components/ui'
import { personal } from '../data/personal'
import { education } from '../data/education'

export default function About() {
  return (
    <PageShell title="About">
      <PageHead kicker="About" title="Engineer by curiosity, builder by habit" lead={personal.intro} />
      <section className="wrap about">
        <Reveal className="about__photo">
          <div className="portrait"><img src={personal.portrait} alt="Portrait of Sathick A.S" width="800" height="1000" /></div>
          <ul className="facts">
            <li><span>Born</span>{personal.born}</li>
            <li><span>University</span>B.S. Abdur Rahman Crescent Institute, Chennai</li>
            <li><span>Programme</span>B.Tech Mechanical Engineering (2023 – 2027)</li>
            <li><span>CGPA</span>9.26 (till 6th semester)</li>
            <li><span>Languages</span>{personal.languages.join(', ')}</li>
          </ul>
        </Reveal>

        <div className="about__body">
          <Reveal>
            <h2>Biography</h2>
            {personal.biography.map((p, i) => <p key={i}>{p}</p>)}
          </Reveal>

          <Reveal className="about__grid">
            <article className="card">
              <Compass size={22} />
              <h3>Technical interests</h3>
              <ul className="ticks">{personal.interests.map((i) => <li key={i}>{i}</li>)}</ul>
            </article>
            <article className="card">
              <Target size={22} />
              <h3>Professional goals</h3>
              <p>{personal.goals}</p>
              <p className="muted">Hands-on experience so far spans <Link to="/experience">automotive, aerospace and EV engineering</Link>, supported by <Link to="/projects">self-driven projects</Link>.</p>
            </article>
            <article className="card card--wide">
              <Trophy size={22} />
              <h3>Achievements</h3>
              <ul className="ticks">{personal.achievements.map((a) => <li key={a}>{a}</li>)}</ul>
              <Link className="textlink" to="/certifications">See the certificates <ArrowRight size={16} /></Link>
            </article>
            <article className="card card--wide">
              <GraduationCap size={22} />
              <h3>Academic background</h3>
              <ul className="ticks">{education.map((e) => <li key={e.id}><b>{e.degree}</b> — {e.institution} ({e.duration}). {e.detail}</li>)}</ul>
            </article>
          </Reveal>

          <Reveal className="about__links">
            <Link className="btn btn--primary" to="/skills">Explore my skills <ArrowRight size={18} /></Link>
            <Link className="btn" to="/projects">See my projects</Link>
            <Link className="btn btn--ghost" to="/contact">Get in touch</Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  )
}
