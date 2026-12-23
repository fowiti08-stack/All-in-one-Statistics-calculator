import type { ReactNode } from 'react'

type StatusNoticeProps = {
  readonly tone?: 'info' | 'warning' | 'error'
  readonly children: ReactNode
}

const TONE_CLASS = {
  info: 'border-electric-500/35 bg-electric-500/10 text-mist-100',
  warning: 'border-warn/40 bg-warn/10 text-warn',
  error: 'border-danger/40 bg-danger/10 text-danger',
}

export function StatusNotice({ tone = 'info', children }: StatusNoticeProps) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={`rounded-xl border px-3.5 py-2.5 text-sm leading-6 ${TONE_CLASS[tone]}`}
    >
      {children}
    </p>
  )
}
