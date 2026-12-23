import { fireEvent, screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ACCOUNTS_UNAVAILABLE, RECOVERY_CODE_ONCE } from '../src/copy'
import { jsonResponse, mockApi, renderApp } from './helpers'

describe('account screens', () => {
  it('shows validation errors on the sign-in form', async () => {
    mockApi()
    renderApp('/sign-in')

    fireEvent.click(await screen.findByRole('button', { name: 'Sign in' }))

    expect(screen.getByText('Enter a username.')).toBeInTheDocument()
    expect(screen.getByText('Enter a password.')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password')
  })

  it('does not claim success when the account API is unavailable', async () => {
    mockApi()
    renderApp('/sign-in')

    fireEvent.change(await screen.findByLabelText('Username'), { target: { value: 'amina' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'local-pass' } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))

    await waitFor(() => {
      expect(screen.getByText(ACCOUNTS_UNAVAILABLE)).toBeInTheDocument()
    })
    expect(screen.getByLabelText('Password')).toHaveValue('')
    expect(screen.queryByText(/signed in as/i)).not.toBeInTheDocument()
  })

  it('shows the recovery code once after a successful registration response', async () => {
    mockApi((url) => {
      if (url.includes('/api/v1/health')) {
        return jsonResponse({ status: 'ok', engineVersion: '0.1.0-accounts' })
      }
      if (url.includes('/api/v1/auth/me')) {
        return jsonResponse({ error: { code: 'unauthenticated', message: 'Sign in is required.' } }, 401)
      }
      if (url.includes('/api/v1/auth/register')) {
        return jsonResponse({
          user: { id: 'user_1', username: 'amina' },
          recoveryCode: 'ONCE-CODE-123',
        })
      }
      return jsonResponse({ error: { code: 'not_available', message: 'unavailable' } }, 503)
    })
    renderApp('/register')

    fireEvent.change(await screen.findByLabelText('Username'), { target: { value: 'amina' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'local-pass' } })
    fireEvent.click(screen.getByRole('button', { name: 'Register' }))

    await waitFor(() => {
      expect(screen.getByText('ONCE-CODE-123')).toBeInTheDocument()
    })
    expect(screen.getByText(RECOVERY_CODE_ONCE)).toBeInTheDocument()
    expect(screen.queryByLabelText('Password')).not.toBeInTheDocument()
  })

  it('does not claim registration succeeded when the server fails', async () => {
    mockApi((url) => {
      if (url.includes('/api/v1/health')) {
        return jsonResponse({ status: 'ok', engineVersion: '0.1.0-accounts' })
      }
      if (url.includes('/api/v1/auth/me')) {
        return jsonResponse({ error: { code: 'unauthenticated', message: 'Sign in is required.' } }, 401)
      }
      if (url.includes('/api/v1/auth/register')) {
        return jsonResponse({ error: { code: 'server_error', message: 'failed' } }, 500)
      }
      return jsonResponse({ error: { code: 'not_available', message: 'unavailable' } }, 503)
    })
    renderApp('/register')

    fireEvent.change(await screen.findByLabelText('Username'), { target: { value: 'amina' } })
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'local-pass' } })
    fireEvent.click(screen.getByRole('button', { name: 'Register' }))

    await waitFor(() => {
      expect(screen.getByText(ACCOUNTS_UNAVAILABLE)).toBeInTheDocument()
    })
    expect(screen.queryByText(/Save your recovery code/)).not.toBeInTheDocument()
    expect(screen.queryByText(/ONCE-CODE/)).not.toBeInTheDocument()
  })

  it('shows recovery success only after the server accepts the code', async () => {
    mockApi((url) => {
      if (url.includes('/api/v1/health')) {
        return jsonResponse({ status: 'ok', engineVersion: '0.1.0-accounts' })
      }
      if (url.includes('/api/v1/auth/me')) {
        return jsonResponse({ error: { code: 'unauthenticated', message: 'Sign in is required.' } }, 401)
      }
      if (url.includes('/api/v1/auth/recover')) {
        return jsonResponse({ status: 'ok' })
      }
      return jsonResponse({ error: { code: 'not_available', message: 'unavailable' } }, 503)
    })
    renderApp('/recover')

    fireEvent.change(await screen.findByLabelText('Username'), { target: { value: 'amina' } })
    fireEvent.change(screen.getByLabelText('Recovery code'), { target: { value: 'ONCE-CODE-123' } })
    fireEvent.change(screen.getByLabelText('New password'), { target: { value: 'new-local-pass' } })
    fireEvent.click(screen.getByRole('button', { name: 'Recover account' }))

    expect(await screen.findByRole('heading', { name: 'Password updated' })).toBeInTheDocument()
    expect(screen.getByText(/cannot be used again/)).toBeInTheDocument()
  })

  it('keeps the recovery form labelled and does not echo a stored recovery code', async () => {
    mockApi()
    renderApp('/recover')

    expect(await screen.findByRole('heading', { name: 'Recover account' })).toBeInTheDocument()
    expect(screen.getByLabelText('Recovery code')).toHaveValue('')
    expect(screen.getByText(/There is no email recovery/)).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'amina' } })
    fireEvent.change(screen.getByLabelText('Recovery code'), { target: { value: 'ONCE-CODE-123' } })
    fireEvent.change(screen.getByLabelText('New password'), { target: { value: 'new-local-pass' } })
    fireEvent.click(screen.getByRole('button', { name: 'Recover account' }))

    await waitFor(() => {
      expect(screen.getByText(ACCOUNTS_UNAVAILABLE)).toBeInTheDocument()
    })
    expect(screen.getByLabelText('Recovery code')).toHaveValue('')
    expect(screen.getByLabelText('New password')).toHaveAttribute('type', 'password')
    expect(screen.getByLabelText('New password')).toHaveValue('')
    expect(screen.queryByRole('heading', { name: 'Password updated' })).not.toBeInTheDocument()
  })
})
