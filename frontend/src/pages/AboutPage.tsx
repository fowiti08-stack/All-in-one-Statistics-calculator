import { Card } from '../components/Card'

export function AboutPage() {
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-semibold text-white">About</h1>
      <Card title="The Techies Stats Calc">
        <p className="text-mist-300">
          Educational statistics software from The Techies. Slogan: Explore. Build. Innovate.
        </p>
        <p className="mt-3 text-mist-300">
          The app is meant to run on one computer, with a local browser, a local API, and later a
          local SQLite file. It is not a hosted multi-user site.
        </p>
      </Card>
      <Card title="Current phase">
        <p className="text-mist-300">
          Phase 2 includes the app shell, navigation, theme, account screens, dashboard
          placeholders, and local dataset editing. Official calculations, working accounts, saved
          datasets, history, charts, and reports are not available yet.
        </p>
      </Card>
      <Card title="Legacy command-line tool">
        <p className="text-mist-300">
          The original StatCalc C program remains frozen in legacy/statcalc. The web app does not
          use that program as its calculation engine.
        </p>
      </Card>
      <Card title="License">
        <p className="text-mist-300">GNU GPL v3. See the LICENSE file in the repository.</p>
      </Card>
    </div>
  )
}
