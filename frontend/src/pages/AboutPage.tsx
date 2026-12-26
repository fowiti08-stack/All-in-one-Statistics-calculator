import { Card } from '../components/Card'
import { PageHeader } from '../components/PageHeader'

export function AboutPage() {
  return (
    <div className="page-enter grid max-w-3xl gap-4">
      <PageHeader eyebrow="App" title="About">
        <p>Educational statistics software from The Techies. Explore. Build. Innovate.</p>
      </PageHeader>
      <Card title="The Techies Stats Calc">
        <p className="leading-6 text-mist-300">
          Educational statistics software from The Techies. Slogan: Explore. Build. Innovate.
        </p>
        <p className="mt-3 leading-6 text-mist-300">
          The app is meant to run on one computer, with a local browser, a local API, and later a
          local SQLite file. It is not a hosted multi-user site.
        </p>
      </Card>
      <Card title="Current phase">
        <p className="leading-6 text-mist-300">
          The app shell, local accounts, and dataset editing are in place. Official calculations,
          saved datasets, history, charts, and reports are not available yet.
        </p>
      </Card>
      <Card title="Legacy command-line tool">
        <p className="leading-6 text-mist-300">
          The original StatCalc C program remains frozen in legacy/statcalc. The web app does not
          use that program as its calculation engine.
        </p>
      </Card>
      <Card title="License">
        <p className="leading-6 text-mist-300">GNU GPL v3. See the LICENSE file in the repository.</p>
      </Card>
    </div>
  )
}
