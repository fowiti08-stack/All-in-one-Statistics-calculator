import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { EmptyState } from '../components/EmptyState'
import { PageHeader } from '../components/PageHeader'
import { DatasetEditor } from '../features/dataset/DatasetEditor'
import { MAIN_NAV } from '../nav'
import { useSession } from '../session/useSession'

const SHORTCUTS = MAIN_NAV.filter((item) => item.to !== '/' && item.to !== '/about')

const EMPTY_PANELS = [
  {
    title: 'Saved datasets',
    body: 'Saved datasets appear here after sign-in, and only for the signed-in person. Dataset storage is not available yet, so this list stays empty.',
  },
  {
    title: 'Recent calculations',
    body: 'Recent calculations appear here after sign-in. Scratch work is not stored. The calculation engine is not available yet.',
  },
  {
    title: 'Recently used tools',
    body: 'No tools have been used yet. Shortcuts will collect here after the calculation modules are available.',
  },
  {
    title: 'Learning resources',
    body: 'Concept pages with definitions, formulas, worked examples, and common mistakes will load from the educational content store. That content is not available yet.',
  },
]

const MODULE_PATHS = new Set([
  '/descriptive',
  '/grouped-data',
  '/probability',
  '/distributions',
  '/hypothesis-testing',
  '/correlation-regression',
  '/visualization',
])

export function DashboardPage() {
  const { user, ready } = useSession()
  let sessionLine = 'Checking the local session…'
  if (ready && user) {
    sessionLine = `Signed in as ${user.username}. Personal lists stay empty until storage is available.`
  } else if (ready) {
    sessionLine = 'Signed out. Scratch editing stays on this screen. Saving requires sign-in.'
  }

  return (
    <div className="grid gap-6">
      <PageHeader eyebrow="Dashboard" title="Welcome to The Techies Stats Calc">
        <p>
          Enter a dataset and move between the planned tools. Scratch editing works while signed
          out. Official results will come from the local calculation engine, not from this page.
        </p>
      </PageHeader>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-navy-600/70 bg-navy-900/70 px-4 py-4">
          <p className="eyebrow">Session</p>
          <p className="mt-2 text-sm leading-6 text-mist-100">{sessionLine}</p>
        </div>
        <div className="rounded-2xl border border-navy-600/70 bg-navy-900/70 px-4 py-4">
          <p className="eyebrow">Engine</p>
          <p className="mt-2 text-sm leading-6 text-mist-100">
            Official calculations are not available yet. This page does not compute results.
          </p>
        </div>
        <div className="rounded-2xl border border-navy-600/70 bg-navy-900/70 px-4 py-4">
          <p className="eyebrow">Scratch</p>
          <p className="mt-2 text-sm leading-6 text-mist-100">
            Numbers stay on this screen. They are not stored and they are not turned into
            statistics.
          </p>
        </div>
      </div>

      <Card className="border-electric-500/40">
        <DatasetEditor headingId="quick-dataset" />
      </Card>

      <Card title="Shortcuts">
        <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {SHORTCUTS.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="block rounded-xl border border-navy-600 bg-navy-800/80 px-3 py-3 text-sm font-medium text-mist-100 transition-colors duration-150 hover:border-electric-400 hover:bg-navy-700 hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {EMPTY_PANELS.map((panel) => (
          <Card key={panel.title} title={panel.title}>
            <EmptyState>
              <p>{panel.body}</p>
            </EmptyState>
          </Card>
        ))}
      </div>

      <Card title="Modules">
        <ul className="grid gap-3 md:grid-cols-2">
          {MAIN_NAV.filter((item) => MODULE_PATHS.has(item.to)).map((item) => (
            <li key={item.to} className="rounded-xl border border-navy-600 bg-navy-800/70 p-4">
              <h3 className="font-semibold tracking-tight text-white">{item.label}</h3>
              <p className="mt-2 text-sm leading-6 text-mist-300">
                Not available yet. This module does not compute results.
              </p>
              <Link
                to={item.to}
                className="mt-3 inline-flex text-sm font-medium text-electric-300 hover:underline"
              >
                Open {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
