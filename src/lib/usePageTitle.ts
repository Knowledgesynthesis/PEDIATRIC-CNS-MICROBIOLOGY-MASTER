import { useEffect } from 'react'

const BASE = 'Pediatric CNS Microbiology Master'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${BASE}` : BASE
  }, [title])
}
