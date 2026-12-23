import { Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { useSession } from '../session/useSession'

type GatedPageProps = {
  title: string
  description: string
}

export function GatedPage({ title, description }: GatedPageProps) {
  const { user, ready } = useSession()

  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-semibold text-white">{title}</h1>
      <Card>
        <p className="text-mist-300">{description}</p>
        {!ready ? (
          <p className="mt-3 text-sm text-mist-300">Checking the local session…</p>
        ) : user ? (
          <p className="mt-3 text-sm text-mist-300">
            Signed in as {user.username}. Saved personal data is not available yet.
          </p>
        ) : (
          <>
            <p className="mt-3 text-sm text-mist-300">Sign in to open personal pages.</p>
            <Link to="/sign-in" className="mt-4 inline-block text-electric-300 hover:underline">
              Open the sign-in screen
            </Link>
          </>
        )}
      </Card>
    </div>
  )
}
