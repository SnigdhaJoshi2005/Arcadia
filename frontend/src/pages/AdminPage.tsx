import { PagePlaceholder } from '../components/ui/PagePlaceholder'

export function AdminPage() {
  return (
    <PagePlaceholder title="Admin Dashboard" description="Manage games, users, and achievements from one place.">
      <p className="text-sm text-slate-400">This page will connect to the admin API once the backend is available.</p>
    </PagePlaceholder>
  )
}
