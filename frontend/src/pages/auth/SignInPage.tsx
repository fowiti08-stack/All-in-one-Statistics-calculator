import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { signIn } from '../../api/auth'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { Field } from '../../components/Field'
import { StatusNotice } from '../../components/StatusNotice'
import { ACCOUNTS_UNAVAILABLE } from '../../copy'
import { accountRequestMessage } from './accountStatus'
import { validatePassword, validateUsername } from './authValidation'

export function SignInPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [usernameError, setUsernameError] = useState<string>()
  const [passwordError, setPasswordError] = useState<string>()
  const [formMessage, setFormMessage] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextUsernameError = validateUsername(username)
    const nextPasswordError = validatePassword(password)
    setUsernameError(nextUsernameError)
    setPasswordError(nextPasswordError)
    setFormMessage(null)
    if (nextUsernameError || nextPasswordError) {
      return
    }

    setSubmitting(true)
    try {
      await signIn(username.trim(), password)
      setFormMessage(
        'The local API accepted a sign-in request. This Phase 2 screen still does not open saved datasets or history.',
      )
    } catch (error) {
      const message = accountRequestMessage(error)
      setFormMessage(message === ACCOUNTS_UNAVAILABLE ? 'Sign-in could not continue.' : message)
    } finally {
      setPassword('')
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto grid max-w-xl gap-4">
      <h1 className="text-3xl font-semibold text-white">Sign in</h1>
      <StatusNotice tone="warning">{ACCOUNTS_UNAVAILABLE}</StatusNotice>
      <Card>
        <form className="grid gap-4" onSubmit={onSubmit} noValidate>
          <Field
            label="Username"
            name="username"
            autoComplete="username"
            value={username}
            error={usernameError}
            onChange={(event) => setUsername(event.target.value)}
          />
          <Field
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            error={passwordError}
            onChange={(event) => setPassword(event.target.value)}
          />
          {formMessage ? <StatusNotice tone="error">{formMessage}</StatusNotice> : null}
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Checking…' : 'Sign in'}
          </Button>
        </form>
      </Card>
      <p className="text-sm text-mist-300">
        Need an account?{' '}
        <Link to="/register" className="text-electric-300 hover:underline">
          Register
        </Link>
        . Forgot the password?{' '}
        <Link to="/recover" className="text-electric-300 hover:underline">
          Recover with the one-time code
        </Link>
        .
      </p>
    </div>
  )
}
