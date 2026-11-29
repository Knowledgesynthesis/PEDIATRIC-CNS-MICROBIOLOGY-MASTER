import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { RotateCcw } from 'lucide-react'

/** Shown when a route fails — most often a stale chunk after a new deployment. */
export function RouteError() {
  const err = useRouteError()
  const status = isRouteErrorResponse(err) ? err.status : undefined
  const message = err instanceof Error ? err.message : ''
  const stale = /dynamically imported module|Failed to fetch|Importing a module script failed|error loading/i.test(message)
  return (
    <div className="grid min-h-dvh place-items-center p-6">
      <div className="card max-w-md p-8 text-center">
        <p className="eyebrow">{status ?? 'Something went wrong'}</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{stale ? 'A newer version is available' : 'This page could not load'}</h1>
        <p className="muted mt-2">{stale ? 'The app was updated while this tab was open. Reload to get the latest content.' : message || 'Please try again.'}</p>
        <div className="mt-6 flex justify-center gap-2">
          <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
            <RotateCcw className="size-4" /> Reload
          </button>
          <Link to="/" className="btn-secondary" reloadDocument>
            Home
          </Link>
        </div>
      </div>
    </div>
  )
}
