export class ApiError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, code: string, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

type ErrorBody = {
  error?: {
    code?: string
    message?: string
  }
}

async function parseBody(response: Response): Promise<unknown> {
  const text = await response.text()
  if (!text) {
    return null
  }
  try {
    return JSON.parse(text) as unknown
  } catch {
    return null
  }
}

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(path, {
      credentials: 'include',
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
        ...init?.headers,
      },
    })
  } catch {
    throw new ApiError(0, 'unreachable', 'Could not reach the local server.')
  }

  const body = await parseBody(response)
  if (!response.ok) {
    const errorBody = body as ErrorBody | null
    throw new ApiError(
      response.status,
      errorBody?.error?.code ?? (response.status === 404 || response.status === 405 ? 'not_available' : 'request_failed'),
      errorBody?.error?.message ?? 'The local API did not accept this request.',
    )
  }

  return body as T
}
