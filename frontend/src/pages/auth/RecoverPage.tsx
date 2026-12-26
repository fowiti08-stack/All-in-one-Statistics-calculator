import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { recoverAccount } from '../../api/auth'
import { AuthLayout } from '../../components/AuthLayout'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { Field } from '../../components/Field'
import { PageHeader } from '../../components/PageHeader'
import { StatusNotice } from '../../components/StatusNotice'
import { accountRequestMessage } from './accountStatus'
import { validatePassword, validateRecoveryCode, validateUsername } from './authValidation'

export function RecoverPage() {
  const [username, setUsername] = useState('')
  const [recoveryCode, setRecoveryCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [usernameError, setUsernameError] = useState<string>()
  const [codeError, setCodeError] = useState<string>()
  const [passwordError, setPasswordError] = useState<string>()
  const [formMessage, setFormMessage] = useState<string | null>(null)
  const [recovered, setRecovered] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextUsernameError = validateUsername(username)
    const nextCodeError = validateRecoveryCode(recoveryCode)
    const nextPasswordError = validatePassword(newPassword, 'new password')
    setUsernameError(nextUsernameError)
    setCodeError(nextCodeError)
    setPasswordError(nextPasswordError)
    setFormMessage(null)
    if (nextUsernameError || nextCodeError || nextPasswordError) {
      return
    }

    setSubmitting(true)
    try {
      await recoverAccount(username.trim(), recoveryCode.trim(), newPassword)
      setRecovered(true)
    } catch (error) {
      setFormMessage(accountRequestMessage(error))
    } finally {
      setNewPassword('')
      setRecoveryCode('')
      setSubmitting(false)
    }
  }

  if (recovered) {
    return (
      <AuthLayout>
        <PageHeader eyebrow="Account" title="Password updated" />
        <StatusNotice>
          The recovery code has been used and cannot be used again. Sign in with the new password.
        </StatusNotice>
        <Link to="/sign-in" className="text-sm font-medium text-electric-300 hover:underline">
          Continue to sign in
        </Link>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <PageHeader eyebrow="Account" title="Recover account">
        <p className="text-sm leading-6">
          Recovery uses the username and the one-time code shown at registration. There is no email
          recovery.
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
            label="Recovery code"
            name="recovery-code"
            autoComplete="off"
            value={recoveryCode}
            error={codeError}
            onChange={(event) => setRecoveryCode(event.target.value)}
          />
          <Field
            label="New password"
            name="new-password"
            type="password"
            autoComplete="new-password"
            value={newPassword}
            error={passwordError}
            onChange={(event) => setNewPassword(event.target.value)}
          />
          {formMessage ? <StatusNotice tone="error">{formMessage}</StatusNotice> : null}
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Updating password…' : 'Recover account'}
          </Button>
        </form>
      </Card>
      <p className="text-sm leading-6 text-mist-300">
        Remembered the password?{' '}
        <Link to="/sign-in" className="font-medium text-electric-300 hover:underline">
          Sign in
        </Link>
        .
      </p>
    </AuthLayout>
  )
}
