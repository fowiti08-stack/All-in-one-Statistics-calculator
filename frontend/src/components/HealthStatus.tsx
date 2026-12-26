import { memo, useEffect, useState } from 'react'
import { getHealth } from '../api/health'

export const HealthStatus = memo(function HealthStatus() {
  const [healthLabel, setHealthLabel] = useState('Checking local API…')
  const [ok, setOk] = useState<boolean | null>(null)

  useEffect(() => {
    let cancelled = false
    getHealth()
      .then((health) => {
        if (!cancelled) {
          setOk(true)
          setHealthLabel(`Local API ${health.status} · engine ${health.engineVersion}`)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setOk(false)
          setHealthLabel('Local API is not reachable')
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <p className="flex items-center gap-2 whitespace-nowrap text-xs leading-5 text-mist-300">
      <span
        aria-hidden="true"
        className={`size-2 shrink-0 rounded-full ${
          ok === null ? 'bg-mist-500' : ok ? 'bg-electric-400' : 'bg-danger'
        }`}
      />
      <span>{healthLabel}</span>
    </p>
  )
})
