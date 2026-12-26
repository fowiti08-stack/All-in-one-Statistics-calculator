import type { ReactNode } from 'react'

type EmptyStateProps = {
  readonly title?: string
  readonly children: ReactNode
  readonly action?: ReactNode
}

export function EmptyState({ title, children, action }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-navy-600 bg-navy-950/55 px-4 py-5">
      {title ? <p className="font-semibold tracking-tight text-white">{title}</p> : null}
      <div className={`text-sm leading-6 text-mist-300 ${title ? 'mt-2' : ''}`}>{children}</div>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  )
}
