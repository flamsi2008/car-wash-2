import type { SVGProps } from 'react'

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function TelegramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M21.94 4.3a1 1 0 0 0-1.36-1.08L2.66 10.2a1 1 0 0 0 .06 1.88l4.5 1.43 1.73 5.4a1 1 0 0 0 1.66.4l2.5-2.45 4.4 3.24a1 1 0 0 0 1.57-.6l2.86-15.2ZM9.6 13.9l8.3-7.33-6.66 8.5-.3 2.92-1.34-4.1Z" />
    </svg>
  )
}
