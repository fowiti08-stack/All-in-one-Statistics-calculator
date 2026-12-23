import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getCurrentUser, signOut, type PublicUser } from '../api/auth'
import { SessionContext } from './sessionState'

export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<PublicUser | null>(null)
  const [ready, setReady] = useState(false)

  const refresh = useCallback(async () => {
    const next = await getCurrentUser()
    setUser(next)
    setReady(true)
  }, [])

  const logout = useCallback(async () => {
    await signOut()
    setUser(null)
  }, [])

  useEffect(() => {
    let cancelled = false
    getCurrentUser()
      .then((next) => {
        if (!cancelled) {
          setUser(next)
          setReady(true)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setUser(null)
          setReady(true)
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo(
    () => ({ user, ready, setUser, refresh, logout }),
    [user, ready, refresh, logout],
  )

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}
