import PageShell from '../components/PageShell'
import ContactBlock from '../components/ContactBlock'
import { PageHead } from '../components/ui'
import { contact } from '../data/contact'

export default function Contact() {
  return (
    <PageShell title="Contact">
      <PageHead kicker="Contact" title="Get in touch" lead="Open to internships, research collaborations and engineering projects — aerospace, CAD/CAE and prototyping especially." />
      <section className="wrap">
        <ContactBlock />
        <p className="muted center" style={{ marginTop: 28 }}>Based in {contact.location}.</p>
      </section>
    </PageShell>
  )
}
