import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { vi } from 'vitest'
import App from '../src/App'
import { SessionProvider } from '../src/session/SessionContext'

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

export function mockApi(
  handler?: (url: string, init?: RequestInit) => Response | Promise<Response>,
) {
  const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input)
    if (handler) {
      return handler(url, init)
    }
    if (url.includes('/api/v1/health')) {
      return jsonResponse({ status: 'ok', engineVersion: '0.1.0-accounts' })
    }
    if (url.includes('/api/v1/auth/me')) {
      return jsonResponse({ error: { code: 'unauthenticated', message: 'Sign in is required.' } }, 401)
    }
    return jsonResponse(
      { error: { code: 'not_available', message: 'The local API did not accept this request.' } },
      503,
    )
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

export function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <SessionProvider>
        <App />
      </SessionProvider>
    </MemoryRouter>,
  )
}
