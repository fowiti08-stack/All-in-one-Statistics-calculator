import type { ReactNode } from 'react'

type PageHeaderProps = {
  readonly eyebrow?: string
  readonly title: string
  readonly children?: ReactNode
}

export function PageHeader({ eyebrow, title, children }: PageHeaderProps) {
  return (
    <header className="grid gap-2.5">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1 className="page-title">{title}</h1>
      {children ? <div className="lede grid gap-2">{children}</div> : null}
    </header>
  )
}
