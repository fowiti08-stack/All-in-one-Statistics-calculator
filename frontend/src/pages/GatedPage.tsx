import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { PageHeader } from '../components/PageHeader'
import { useSession } from '../session/useSession'

type GatedPageProps = {
  readonly title: string
  readonly description: string
}

export function GatedPage({ title, description }: GatedPageProps) {
  const { user, ready } = useSession()

  let sessionNote = 'Checking the local session…'
  if (ready && user) {
    sessionNote = `Signed in as ${user.username}. Saved personal data is not available yet.`
  } else if (ready) {
    sessionNote = 'Sign in to open personal pages.'
  }

  return (
    <div className="grid max-w-3xl gap-4">
      <PageHeader title={title} />
      <Card>
        <div className="rounded-xl border border-dashed border-navy-600 bg-navy-950/50 px-4 py-5">
          <p className="leading-6 text-mist-300">{description}</p>
          <p className="mt-3 text-sm leading-6 text-mist-300">{sessionNote}</p>
          {ready && !user ? (
            <Link
              to="/sign-in"
              className="mt-4 inline-flex text-sm font-medium text-electric-300 hover:underline"
            >
              Open the sign-in screen
            </Link>
          ) : null}
        </div>
      </Card>
    </div>
  )
}
