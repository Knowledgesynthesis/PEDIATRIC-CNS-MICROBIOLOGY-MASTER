import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router'
import { GlossaryTip } from '@/components/content/GlossaryTip'
import { slugify } from './slug'

/**
 * Renders lightweight inline markup used throughout the content:
 *   **bold**   *italic*   {{glossary term}}   [[label|/internal/path]]
 */
const TOKEN = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\{\{[^}]+\}\}|\[\[[^\]]+\]\])/g

export function renderInline(text: string): ReactNode {
  const parts = text.split(TOKEN)
  return parts.map((part, i) => {
    if (!part) return null
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    if (part.startsWith('{{') && part.endsWith('}}')) return <GlossaryTip key={i} term={part.slice(2, -2)} />
    if (part.startsWith('[[') && part.endsWith(']]')) {
      const [label, href] = part.slice(2, -2).split('|')
      return (
        <Link key={i} to={href ?? '#'} className="font-medium text-teal-700 underline-offset-2 hover:underline dark:text-teal-300">
          {label}
        </Link>
      )
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>
    return <Fragment key={i}>{part}</Fragment>
  })
}

/** Plain-text version (for search and aria labels). */
export function stripInline(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\{\{([^}]+)\}\}/g, '$1')
    .replace(/\[\[([^|\]]+)\|?[^\]]*\]\]/g, '$1')
}

export { slugify }
