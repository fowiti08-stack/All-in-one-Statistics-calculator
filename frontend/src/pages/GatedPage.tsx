import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { EmptyState } from '../components/EmptyState'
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
    <div className="page-enter grid max-w-3xl gap-4">
      <PageHeader title={title} />
      <Card>
        <EmptyState
          action={
            ready && !user ? (
              <Link to="/sign-in" className="inline-flex text-sm font-medium text-electric-300 hover:underline">
                Open the sign-in screen
              </Link>
            ) : null
          }
        >
          <p>{description}</p>
          <p className="mt-3">{sessionNote}</p>
        </EmptyState>
      </Card>
    </div>
  )
}
