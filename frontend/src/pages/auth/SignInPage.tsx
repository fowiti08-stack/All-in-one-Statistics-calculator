import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signIn } from '../../api/auth'
import { AuthLayout } from '../../components/AuthLayout'
import { Button } from '../../components/Button'
import { Card } from '../../components/Card'
import { Field } from '../../components/Field'
import { PageHeader } from '../../components/PageHeader'
import { StatusNotice } from '../../components/StatusNotice'
import { useSession } from '../../session/useSession'
import { accountRequestMessage } from './accountStatus'
import { validatePassword, validateUsername } from './authValidation'

export function SignInPage() {
  const navigate = useNavigate()
  const { setUser } = useSession()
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
      const result = await signIn(username.trim(), password)
      if (!result.user) {
        setFormMessage('Sign-in did not return an account. You are not signed in.')
        return
      }
      setUser(result.user)
      navigate('/')
    } catch (error) {
      setFormMessage(accountRequestMessage(error))
    } finally {
      setPassword('')
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <PageHeader eyebrow="Account" title="Sign in" />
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
            {submitting ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
      </Card>
      <p className="text-sm leading-6 text-mist-300">
        Need an account?{' '}
        <Link to="/register" className="font-medium text-electric-300 hover:underline">
          Register
        </Link>
        . Forgot the password?{' '}
        <Link to="/recover" className="font-medium text-electric-300 hover:underline">
          Recover with the one-time code
        </Link>
        .
      </p>
    </AuthLayout>
  )
}
