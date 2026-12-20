import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'

export function RegisterPage() {
  return (
    <PagePlaceholder title="Create account" description="Keep your scores, history, and achievements in one place.">
      <Card className="max-w-md">
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
          }}
        >
          <Input label="Username" name="username" required autoComplete="username" />
          <Input label="Email" name="email" type="email" required autoComplete="email" />
          <Input label="Password" name="password" type="password" required minLength={8} autoComplete="new-password" />
          <Button type="submit" className="w-full">
            Create account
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
