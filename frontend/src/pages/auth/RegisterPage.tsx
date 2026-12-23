import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { registerAccount } from '../../api/auth'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { Field } from '../../components/Field'
import { StatusNotice } from '../../components/StatusNotice'
import { ACCOUNTS_UNAVAILABLE, RECOVERY_CODE_ONCE } from '../../copy'
import { accountRequestMessage } from './accountStatus'
import { validatePassword, validateUsername } from './authValidation'

export function RegisterPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [usernameError, setUsernameError] = useState<string>()
  const [passwordError, setPasswordError] = useState<string>()
  const [formMessage, setFormMessage] = useState<string | null>(null)
  const [recoveryCode, setRecoveryCode] = useState<string | null>(null)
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
      const result = await registerAccount(username.trim(), password)
      if (!result.recoveryCode) {
        setFormMessage('Registration did not return a recovery code. The account was not confirmed.')
        return
      }
      setRecoveryCode(result.recoveryCode)
    } catch (error) {
      const message = accountRequestMessage(error)
      setFormMessage(message === ACCOUNTS_UNAVAILABLE ? 'Registration could not continue.' : message)
    } finally {
      setPassword('')
      setSubmitting(false)
    }
  }

  if (recoveryCode) {
    return (
      <div className="mx-auto grid max-w-xl gap-4">
        <h1 className="text-3xl font-semibold text-white">Save your recovery code</h1>
        <StatusNotice tone="warning">{RECOVERY_CODE_ONCE}</StatusNotice>
        <Card>
          <p className="text-sm text-mist-300">Recovery code</p>
          <p className="mt-2 break-all rounded-lg border border-electric-500/40 bg-navy-950 px-3 py-3 font-mono text-lg text-white">
            {recoveryCode}
          </p>
          <p className="mt-3 text-sm text-mist-300">
            This page will not show the code again after you leave.
          </p>
        </Card>
        <Link to="/sign-in" className="text-electric-300 hover:underline">
          Continue to sign in
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto grid max-w-xl gap-4">
      <h1 className="text-3xl font-semibold text-white">Register</h1>
      <StatusNotice tone="warning">{ACCOUNTS_UNAVAILABLE}</StatusNotice>
      <p className="text-sm text-mist-300">
        After a later phase enables local accounts, registration will show a one-time recovery code.
        Keep that code. It is not stored in readable form and it is not emailed. If you lose both the
        password and the code, the account cannot be recovered.
      </p>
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
            name="new-password"
            type="password"
            autoComplete="new-password"
            value={password}
            error={passwordError}
            hint="Use 8 to 128 characters."
            onChange={(event) => setPassword(event.target.value)}
          />
          {formMessage ? <StatusNotice tone="error">{formMessage}</StatusNotice> : null}
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Checking…' : 'Register'}
          </Button>
        </form>
      </Card>
      <p className="text-sm text-mist-300">
        Already registered?{' '}
        <Link to="/sign-in" className="text-electric-300 hover:underline">
          Sign in
        </Link>
        .
      </p>
    </div>
  )
}
