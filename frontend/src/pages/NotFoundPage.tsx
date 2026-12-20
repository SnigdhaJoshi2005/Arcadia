import { Link } from 'react-router-dom'
import { PagePlaceholder } from '../components/ui/PagePlaceholder'

export function NotFoundPage() {
  return (
    <PagePlaceholder title="Page not found" description="That page is not part of Arcadia.">
      <Link to="/" className="text-sm font-semibold text-arcade-cyan hover:underline">
        Return home
      </Link>
    </PagePlaceholder>
  )
}
