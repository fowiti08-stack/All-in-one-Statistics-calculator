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

export function registerAccount(username: string, password: string): Promise<RegisterResponse> {
  return apiRequest<RegisterResponse>('/api/v1/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
}

export function signIn(username: string, password: string): Promise<LoginResponse> {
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
