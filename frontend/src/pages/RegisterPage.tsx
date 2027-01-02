import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'
import { useAuth } from '../context/AuthContext'
import { getApiErrorMessage } from '../services/api'
import { authService } from '../services/auth.service'

export function RegisterPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    const form = new FormData(event.currentTarget)
    try {
      const result = await authService.register({
        username: String(form.get('username') ?? ''),
        email: String(form.get('email') ?? ''),
        password: String(form.get('password') ?? ''),
      })
      login(result.user, result.token)
      navigate('/')
    } catch (error: unknown) {
      setError(getApiErrorMessage(error, 'Could not create account. Please try again.'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PagePlaceholder title="Create account" description="Keep your scores, history, and achievements in one place.">
      <Card className="max-w-md">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input label="Username" name="username" required autoComplete="username" />
          <Input label="Email" name="email" type="email" required autoComplete="email" />
          <Input label="Password" name="password" type="password" required minLength={8} autoComplete="new-password" />
          {error ? <p className="text-sm text-rose-400">{error}</p> : null}
          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? 'Creating account...' : 'Create account'}
          </Button>
        </form>
        <p className="mt-4 text-sm text-slate-400">
          Already registered?{' '}
          <Link to="/login" className="text-arcade-cyan hover:underline">
            Login
          </Link>
        </p>
      </Card>
    </PagePlaceholder>
  )
}
