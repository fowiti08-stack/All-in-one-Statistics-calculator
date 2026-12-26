import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'

export function NotFoundPage() {
  return (
    <div className="page-enter grid max-w-3xl gap-3">
      <PageHeader title="Page not found" />
      <p className="leading-6 text-mist-300">
        That address is not a destination in The Techies Stats Calc.
      </p>
      <Link to="/" className="text-sm font-medium text-electric-300 hover:underline">
        Return to the dashboard
      </Link>
    </div>
  )
}
