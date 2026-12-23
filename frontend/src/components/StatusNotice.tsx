import type { ReactNode } from 'react'

type StatusNoticeProps = {
  tone?: 'info' | 'warning' | 'error'
  children: ReactNode
}

const TONE_CLASS = {
  info: 'border-electric-500/40 bg-navy-800 text-mist-100',
  warning: 'border-warn/40 bg-navy-800 text-warn',
  error: 'border-danger/40 bg-navy-800 text-danger',
}

export function StatusNotice({ tone = 'info', children }: StatusNoticeProps) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={`rounded-lg border px-3 py-2 text-sm ${TONE_CLASS[tone]}`}
    >
      {children}
    </p>
  )
}
