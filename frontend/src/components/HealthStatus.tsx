import { memo, useEffect, useState } from 'react'
import { getHealth } from '../api/health'

export const HealthStatus = memo(function HealthStatus() {
  const [healthLabel, setHealthLabel] = useState('Checking local API…')

  useEffect(() => {
    let cancelled = false
    getHealth()
      .then((health) => {
        if (!cancelled) {
          setHealthLabel(`Local API ${health.status} · engine ${health.engineVersion}`)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setHealthLabel('Local API is not reachable')
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  return <p className="text-xs text-mist-500">{healthLabel}</p>
})
