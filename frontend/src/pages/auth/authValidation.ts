export function validateUsername(username: string): string | undefined {
  if (username.trim().length === 0) {
    return 'Enter a username.'
  }
  return undefined
}

export function validatePassword(password: string, label = 'password'): string | undefined {
  if (password.length === 0) {
    return `Enter a ${label}.`
  }
  if (password.length < 8) {
    return `The ${label} must be at least 8 characters.`
  }
  if (password.length > 128) {
    return `The ${label} must be at most 128 characters.`
  }
  return undefined
}

export function validateRecoveryCode(code: string): string | undefined {
  if (code.trim().length === 0) {
    return 'Enter the recovery code shown at registration.'
  }
  return undefined
}
