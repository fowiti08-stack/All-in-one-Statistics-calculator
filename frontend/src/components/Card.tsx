import type { ReactNode } from 'react'

type CardProps = {
  readonly title?: string
  readonly children: ReactNode
  readonly className?: string
  readonly headingLevel?: 'h2' | 'h3'
}

export function Card({ title, children, className = '', headingLevel = 'h2' }: CardProps) {
  const Heading = headingLevel
  return (
    <section
      className={`rounded-2xl border border-navy-600/70 bg-navy-900/88 p-5 shadow-[var(--shadow-card)] sm:p-6 ${className}`}
    >
      {title ? (
        <Heading className="text-lg font-semibold tracking-tight text-white">{title}</Heading>
      ) : null}
      <div className={title ? 'mt-3' : undefined}>{children}</div>
    </section>
  )
}
