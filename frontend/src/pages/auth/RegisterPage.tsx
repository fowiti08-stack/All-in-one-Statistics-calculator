import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { registerAccount } from '../../api/auth'
import { AuthLayout } from '../../components/AuthLayout'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { Field } from '../../components/Field'
import { PageHeader } from '../../components/PageHeader'
import { StatusNotice } from '../../components/StatusNotice'
import { RECOVERY_CODE_ONCE } from '../../copy'
import { useSession } from '../../session/useSession'
import { accountRequestMessage } from './accountStatus'
import { validatePassword, validateUsername } from './authValidation'

export function RegisterPage() {
  const { setUser } = useSession()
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
      if (!result.recoveryCode || !result.user) {
        setFormMessage('Registration did not return a recovery code. The account was not confirmed.')
        return
      }
      setUser(result.user)
      setRecoveryCode(result.recoveryCode)
    } catch (error) {
      setFormMessage(accountRequestMessage(error))
    } finally {
      setPassword('')
      setSubmitting(false)
    }
  }

  if (recoveryCode) {
    return (
      <AuthLayout>
        <PageHeader eyebrow="Account" title="Save your recovery code" />
        <StatusNotice tone="warning">{RECOVERY_CODE_ONCE}</StatusNotice>
        <Card>
          <p className="text-sm font-medium text-mist-100">Recovery code</p>
          <p className="mt-2 break-all rounded-xl border border-electric-500/40 bg-navy-950 px-4 py-4 font-mono text-lg tracking-wide text-white">
            {recoveryCode}
          </p>
          <p className="mt-3 text-sm leading-6 text-mist-300">
            This page will not show the code again after you leave.
          </p>
        </Card>
        <Link to="/" className="text-sm font-medium text-electric-300 hover:underline">
          Continue to the dashboard
        </Link>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <PageHeader eyebrow="Account" title="Register">
        <p className="text-sm leading-6">
          Registration creates a local account on this computer and shows a one-time recovery code.
          Keep that code. It is not stored in readable form and it is not emailed. If you lose both the
          password and the code, the account cannot be recovered.
        </p>
      </PageHeader>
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
            {submitting ? 'Creating account…' : 'Register'}
          </Button>
        </form>
      </Card>
      <p className="text-sm leading-6 text-mist-300">
        Already registered?{' '}
        <Link to="/sign-in" className="font-medium text-electric-300 hover:underline">
          Sign in
        </Link>
        .
      </p>
    </AuthLayout>
  )
}
