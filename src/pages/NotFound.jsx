import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import { PageHead } from '../components/ui'

export default function NotFound() {
  return (
    <PageShell title="Page not found">
      <PageHead kicker="404" title="This page doesn’t exist" lead="The link may be broken or the page may have moved." />
      <div className="wrap"><Link className="btn btn--primary" to="/">Back to home</Link></div>
    </PageShell>
  )
}
