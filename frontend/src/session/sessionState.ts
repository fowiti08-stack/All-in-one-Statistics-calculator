import { createContext } from 'react'
import type { PublicUser } from '../api/auth'

export type SessionContextValue = {
  user: PublicUser | null
  ready: boolean
  setUser: (user: PublicUser | null) => void
  refresh: () => Promise<void>
  logout: () => Promise<void>
}

export const SessionContext = createContext<SessionContextValue | null>(null)
