import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  children: ReactNode
}

const VARIANT_CLASS: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-electric-500 text-white shadow-[0_10px_24px_-16px_rgb(59_134_255_/_0.95)] hover:bg-electric-400 disabled:bg-navy-600 disabled:text-mist-500 disabled:shadow-none',
  secondary:
    'border border-navy-600 bg-navy-800 text-mist-100 hover:border-electric-400 hover:bg-navy-700 hover:text-white disabled:text-mist-500',
  ghost: 'text-electric-300 hover:bg-navy-800 hover:text-white disabled:text-mist-500',
  danger:
    'border border-danger/40 bg-navy-800 text-danger hover:border-danger hover:bg-navy-700 disabled:text-mist-500',
}

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold tracking-tight transition-colors duration-150 disabled:cursor-not-allowed ${VARIANT_CLASS[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
