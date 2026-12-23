import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="grid gap-3">
      <h1 className="text-3xl font-semibold text-white">Page not found</h1>
      <p className="text-mist-300">That address is not a destination in The Techies Stats Calc.</p>
      <Link to="/" className="text-electric-300 hover:underline">
        Return to the dashboard
      </Link>
    </div>
  )
}
