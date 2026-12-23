import { Link, useLocation } from 'react-router-dom'
import { Card } from '../components/Card'
import { MODULE_PAGES } from '../nav'

export function ModulePlaceholderPage() {
  const location = useLocation()
  const moduleId = location.pathname.replace(/^\//, '')
  const page = MODULE_PAGES[moduleId]

  if (!page) {
    return (
      <div className="grid gap-3">
        <h1 className="text-3xl font-semibold text-white">Page not found</h1>
        <p className="text-mist-300">That destination is not part of this app.</p>
        <Link to="/" className="text-electric-300 hover:underline">
          Return to the dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-semibold text-white">{page.title}</h1>
      <Card>
        <p className="text-mist-300">{page.summary}</p>
        <p className="mt-3 text-sm text-mist-300">
          You can still enter numbers on the dashboard. This page does not compute official
          statistics in the browser.
        </p>
        <Link to="/" className="mt-4 inline-block text-electric-300 hover:underline">
          Open quick dataset input
        </Link>
      </Card>
    </div>
  )
}
