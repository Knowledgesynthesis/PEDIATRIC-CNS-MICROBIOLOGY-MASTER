import { Link } from 'react-router'
import { usePageTitle } from '@/lib/usePageTitle'

export default function NotFound() {
  usePageTitle('Not found')
  return (
    <div className="mx-auto max-w-lg py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">Page not found</h1>
      <p className="muted mt-3">The link may be outdated. Search with Ctrl K, or start from the home page.</p>
      <Link to="/" className="btn-primary mt-6">
        Go home
      </Link>
    </div>
  )
}
