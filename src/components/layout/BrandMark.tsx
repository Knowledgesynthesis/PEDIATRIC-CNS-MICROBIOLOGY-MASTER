import { useId } from 'react'

/** Brand mark: a pyramidal neuron whose nucleus carries an eosinophilic (Cowdry-type) inclusion. */
export function BrandMark({ className }: { className?: string }) {
  // Unique per instance: a shared id would resolve to the copy in the hidden sidebar and render transparent.
  const grad = `pcm-brand-${useId().replace(/:/g, '')}`
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d9488" />
          <stop offset="1" stopColor="#4338ca" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#${grad})`} />
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.8">
        <path d="M32 19V7M32 12l-4.5-4M32 13l4.2-3.6" />
        <path d="M21.5 44.5 11 54.5M16 49.6l-5-1.6M44 44.5 53.5 54M48.6 49.2l5.4-.6" />
      </g>
      <path
        d="M32 17.5c5.2 0 14.6 18.4 14.6 24.4 0 5.1-6.2 7.3-14.6 7.3s-14.6-2.2-14.6-7.3c0-6 9.4-24.4 14.6-24.4Z"
        fill="#fff"
        fillOpacity=".16"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="38.5" r="7.4" fill="#0b1220" fillOpacity=".55" stroke="#fff" strokeWidth="2.2" />
      <circle cx="32" cy="38.5" r="3.3" fill="#fb7185" />
    </svg>
  )
}
