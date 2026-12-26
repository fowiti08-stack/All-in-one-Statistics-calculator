import { Link, useLocation } from 'react-router-dom'
import { Card } from '../components/Card'
import { EmptyState } from '../components/EmptyState'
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
    <div className="page-enter grid max-w-3xl gap-4">
      <PageHeader eyebrow="Module" title={page.title} />
      <Card>
        <EmptyState
          title="Not available yet"
          action={
            <Link to="/" className="inline-flex text-sm font-medium text-electric-300 hover:underline">
              Open quick dataset input
            </Link>
          }
        >
          <p>{page.summary}</p>
          <p className="mt-3">
            You can still enter numbers on the dashboard. This page does not compute official
            statistics in the browser.
          </p>
        </EmptyState>
      </Card>
    </div>
  )
}
