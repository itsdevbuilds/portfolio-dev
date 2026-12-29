import type { ReactNode } from 'react'

// Shared primitives for tile faces and detail views. Styled in styles/base.css.

export function Tags({ items, small }: { items: string[]; small?: boolean }) {
  return (
    <ul className={small ? 'tags tags--small' : 'tags'}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

/** Link that leaves the site: new tab, announced to screen readers. */
export function ExtLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

/** Small uppercase mono label, e.g. "Experience", "Featured project". */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>
}

const paths = {
  arrow: 'M7 17 17 7M8 7h9v9',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  download: 'M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14',
  code: 'm8 8-4 4 4 4m8-8 4 4-4 4',
  close: 'M6 6l12 12M18 6 6 18',
}

/** Stroke icon, 1em square, decorative. */
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
