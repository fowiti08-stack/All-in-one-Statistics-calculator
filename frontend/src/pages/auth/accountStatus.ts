import { ApiError } from '../../api/client'
import { ACCOUNTS_UNAVAILABLE, SERVER_UNREACHABLE } from '../../copy'

export function accountRequestMessage(error: unknown): string {
  if (error instanceof ApiError && error.status === 0) {
    return SERVER_UNREACHABLE
  }
  if (error instanceof ApiError && (error.status === 404 || error.status === 405 || error.status >= 500)) {
    return ACCOUNTS_UNAVAILABLE
  }
  if (error instanceof ApiError && error.message) {
    return error.message
  }
  return ACCOUNTS_UNAVAILABLE
}
