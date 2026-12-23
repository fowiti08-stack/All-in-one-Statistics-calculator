import { Link } from 'react-router-dom'
import { Card } from '../components/Card'

type GatedPageProps = {
  title: string
  description: string
}

export function GatedPage({ title, description }: GatedPageProps) {
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl font-semibold text-white">{title}</h1>
      <Card>
        <p className="text-mist-300">{description}</p>
        <p className="mt-3 text-sm text-mist-300">
          Local accounts are not available yet, so this page cannot list or change personal data.
        </p>
        <Link to="/sign-in" className="mt-4 inline-block text-electric-300 hover:underline">
          Open the sign-in screen
        </Link>
      </Card>
    </div>
  )
}
