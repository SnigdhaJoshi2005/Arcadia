import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'

export function LoginPage() {
  return (
    <PagePlaceholder title="Login" description="Sign in to save scores and appear on the leaderboard.">
      <Card className="max-w-md">
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
          }}
        >
          <Input label="Email" name="email" type="email" required autoComplete="email" />
          <Input label="Password" name="password" type="password" required autoComplete="current-password" />
          <Button type="submit" className="w-full">
            Login
          </Button>
        </form>
        <p className="mt-4 text-sm text-slate-400">
          No account?{' '}
          <Link to="/register" className="text-arcade-cyan hover:underline">
            Register
          </Link>
        </p>
      </Card>
    </PagePlaceholder>
  )
}
