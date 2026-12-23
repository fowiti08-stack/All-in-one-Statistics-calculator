import { apiRequest } from './client'

export type PublicUser = {
  id: string
  username: string
}

export type RegisterResponse = {
  user: PublicUser
  recoveryCode: string
}

export type LoginResponse = {
  user: PublicUser
}

let currentUserRequest: Promise<PublicUser | null> | null = null

export function registerAccount(username: string, password: string): Promise<RegisterResponse> {
  currentUserRequest = null
  return apiRequest<RegisterResponse>('/api/v1/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
}

export function signIn(username: string, password: string): Promise<LoginResponse> {
  currentUserRequest = null
  return apiRequest<LoginResponse>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
}

export function recoverAccount(
  username: string,
  recoveryCode: string,
  newPassword: string,
): Promise<unknown> {
  return apiRequest('/api/v1/auth/recover', {
    method: 'POST',
    body: JSON.stringify({ username, recoveryCode, newPassword }),
  })
}

export function signOut(): Promise<unknown> {
  currentUserRequest = null
  return apiRequest('/api/v1/auth/logout', { method: 'POST' })
}

export function getCurrentUser(): Promise<PublicUser | null> {
  currentUserRequest ??= apiRequest<PublicUser>('/api/v1/auth/me')
    .then((user) => user)
    .catch(() => null)
  return currentUserRequest
}

export function resetAuthCache(): void {
  currentUserRequest = null
}
