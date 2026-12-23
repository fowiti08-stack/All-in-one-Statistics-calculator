import { Link, useLocation } from 'react-router-dom'
import { Card } from '../components/Card'
import { PageHeader } from '../components/PageHeader'
import { MODULE_PAGES } from '../nav'

export function ModulePlaceholderPage() {
  const location = useLocation()
  const moduleId = location.pathname.replace(/^\//, '')
  const page = MODULE_PAGES[moduleId]

  if (!page) {
    return (
      <div className="grid max-w-3xl gap-3">
        <PageHeader title="Page not found" />
        <p className="text-mist-300">That destination is not part of this app.</p>
        <Link to="/" className="text-sm font-medium text-electric-300 hover:underline">
          Return to the dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="grid max-w-3xl gap-4">
      <PageHeader eyebrow="Module" title={page.title} />
      <Card>
        <div className="rounded-xl border border-dashed border-navy-600 bg-navy-950/50 px-4 py-5">
          <p className="leading-6 text-mist-300">{page.summary}</p>
          <p className="mt-3 text-sm leading-6 text-mist-300">
            You can still enter numbers on the dashboard. This page does not compute official
            statistics in the browser.
          </p>
          <Link to="/" className="mt-4 inline-flex text-sm font-medium text-electric-300 hover:underline">
            Open quick dataset input
          </Link>
        </div>
      </Card>
    </div>
  )
}
