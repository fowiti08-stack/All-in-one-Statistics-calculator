import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'
import { resetAuthCache } from '../src/api/auth'
import { resetHealthCache } from '../src/api/health'

afterEach(() => {
  cleanup()
  resetAuthCache()
  resetHealthCache()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})
