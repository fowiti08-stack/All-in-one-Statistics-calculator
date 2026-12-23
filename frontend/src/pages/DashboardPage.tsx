import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { DatasetEditor } from '../features/dataset/DatasetEditor'
import { MAIN_NAV } from '../nav'

const SHORTCUTS = MAIN_NAV.filter((item) => item.to !== '/' && item.to !== '/about')

export function DashboardPage() {
  return (
    <div className="grid gap-6">
      <header className="grid gap-2">
        <p className="text-sm uppercase tracking-wide text-electric-300">Dashboard</p>
        <h1 className="text-3xl font-semibold text-white">Welcome to The Techies Stats Calc</h1>
        <p className="max-w-3xl text-mist-300">
          Enter a dataset, move between the planned tools, and keep account screens ready for a
          later phase. Official results will come from the local calculation engine, not from this
          page.
        </p>
      </header>

      <Card className="border-electric-500/50">
        <DatasetEditor headingId="quick-dataset" />
      </Card>

      <Card title="Shortcuts">
        <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {SHORTCUTS.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="block rounded-lg border border-navy-600 bg-navy-800 px-3 py-3 text-sm text-mist-100 transition-colors duration-150 hover:border-electric-400 hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Saved datasets">
          <p className="text-sm text-mist-300">
            Saved datasets appear here after sign-in, and only for the signed-in person. Local
            accounts are not available yet, so this list stays empty.
          </p>
        </Card>
        <Card title="Recent calculations">
          <p className="text-sm text-mist-300">
            Recent calculations appear here after sign-in. Scratch work is not stored. The
            calculation engine is not available yet.
          </p>
        </Card>
        <Card title="Recently used tools">
          <p className="text-sm text-mist-300">
            No tools have been used yet. Shortcuts will collect here after the calculation modules
            are available.
          </p>
        </Card>
        <Card title="Learning resources">
          <p className="text-sm text-mist-300">
            Concept pages with definitions, formulas, worked examples, and common mistakes will load
            from the educational content store. That content is not available yet.
          </p>
        </Card>
      </div>

      <Card title="Modules">
        <ul className="grid gap-3 md:grid-cols-2">
          {MAIN_NAV.filter((item) =>
            [
              '/descriptive',
              '/grouped-data',
              '/probability',
              '/distributions',
              '/hypothesis-testing',
              '/correlation-regression',
              '/visualization',
            ].includes(item.to),
          ).map((item) => (
            <li key={item.to} className="rounded-lg border border-navy-600 bg-navy-800 p-4">
              <h3 className="font-semibold text-white">{item.label}</h3>
              <p className="mt-2 text-sm text-mist-300">Not available yet. This module does not compute results.</p>
              <Link to={item.to} className="mt-3 inline-block text-sm text-electric-300 hover:underline">
                Open {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
