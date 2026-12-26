import type { ReactNode } from 'react'

type AuthLayoutProps = {
  readonly children: ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="page-enter mx-auto grid w-full max-w-5xl gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
      <aside className="order-2 rounded-2xl border border-navy-600/70 bg-navy-900/80 p-5 sm:p-6 lg:order-1">
        <p className="eyebrow">Local account</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
          This computer, this account
        </h2>
        <p className="mt-3 text-sm leading-6 text-mist-300">
          Sign-in stays on this machine. Passwords and the one-time recovery code are stored only as
          hashes. Recovery uses that code on this computer.
        </p>
        <ul className="mt-4 grid gap-2 text-sm leading-6 text-mist-300">
          <li>Scratch dataset editing works while signed out.</li>
          <li>Saving personal work requires sign-in.</li>
          <li>Official statistics are not computed in the browser.</li>
        </ul>
      </aside>
      <div className="order-1 grid gap-4 lg:order-2">{children}</div>
    </div>
  )
}
