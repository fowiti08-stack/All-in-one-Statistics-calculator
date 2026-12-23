import type { ReactNode } from 'react'

type CardProps = {
  title?: string
  children: ReactNode
  className?: string
  headingLevel?: 'h2' | 'h3'
}

export function Card({ title, children, className = '', headingLevel = 'h2' }: CardProps) {
  const Heading = headingLevel
  return (
    <section className={`rounded-xl border border-navy-600 bg-navy-900 p-5 shadow-sm ${className}`}>
      {title ? <Heading className="text-lg font-semibold text-white">{title}</Heading> : null}
      <div className={title ? 'mt-3' : undefined}>{children}</div>
    </section>
  )
}
