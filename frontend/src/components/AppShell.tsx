import { memo, useCallback, useEffect, useId, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { PHASE_NOTICE } from '../copy'
import { MAIN_NAV } from '../nav'
import { useSession } from '../session/useSession'
import { Button } from './Button'
import { HealthStatus } from './HealthStatus'

function navClass(isActive: boolean): string {
  return `block rounded-lg px-3 py-1.5 text-sm transition-colors duration-150 ${
    isActive
      ? 'bg-electric-500 font-semibold text-white shadow-[inset_3px_0_0_#d7e8ff]'
      : 'text-mist-100 hover:bg-navy-800 hover:text-white'
  }`
}

const MainNav = memo(function MainNav({ onNavigate }: { readonly onNavigate: () => void }) {
  return (
    <nav aria-label="Main" className="grid gap-0.5 px-3 py-2 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
      <p className="px-3 pb-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-mist-500">
        Workspace
      </p>
      {MAIN_NAV.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) => navClass(isActive)}
          onClick={onNavigate}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
})

function AccountNav({ onNavigate }: { readonly onNavigate: () => void }) {
  const { user, logout } = useSession()

  return (
    <div className="mt-auto grid shrink-0 gap-1 border-t border-navy-700 bg-navy-900 px-3 py-3">
      <p className="px-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-mist-500">
        Account
      </p>
      {user ? (
        <>
          <p className="px-3 text-sm text-mist-100">Signed in as {user.username}</p>
          <Button
            variant="secondary"
            onClick={() => {
              void logout()
              onNavigate()
            }}
          >
            Sign out
          </Button>
        </>
      ) : (
        <>
          <NavLink to="/sign-in" className={({ isActive }) => navClass(isActive)} onClick={onNavigate}>
            Sign in
          </NavLink>
          <NavLink to="/register" className={({ isActive }) => navClass(isActive)} onClick={onNavigate}>
            Register
          </NavLink>
          <NavLink to="/recover" className={({ isActive }) => navClass(isActive)} onClick={onNavigate}>
            Recover account
          </NavLink>
        </>
      )}
      <div className="px-3 pt-1">
        <HealthStatus />
      </div>
    </div>
  )
}

function BrandMark({ compact = false }: { readonly compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-xl bg-electric-500 text-sm font-bold text-white shadow-[0_10px_24px_-14px_rgb(59_134_255_/_0.95)]"
      >
        T
      </span>
      <div className="min-w-0">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-electric-300">
          The Techies
        </p>
        {compact ? (
          <p className="truncate font-semibold text-white">Stats Calc</p>
        ) : (
          <h1 className="text-lg font-semibold tracking-tight text-white">The Techies Stats Calc</h1>
        )}
      </div>
    </div>
  )
}

export function AppShell() {
  const menuId = useId()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
  }, [])

  return (
    <div className="min-h-screen text-mist-100">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
        <header className="flex items-center justify-between gap-3 border-b border-navy-700/80 bg-navy-900/90 px-4 py-3 lg:hidden">
          <BrandMark compact />
          <Button
            variant="secondary"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Close menu' : 'Open menu'}
          </Button>
        </header>

        <aside
          id={menuId}
          className={`border-navy-700/80 bg-navy-900/95 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-72 lg:flex-col lg:border-r ${
            menuOpen ? 'block border-b' : 'hidden lg:flex'
          }`}
        >
          <div className="hidden px-5 py-4 lg:block">
            <BrandMark />
            <p className="mt-2 text-sm text-mist-300">Explore. Build. Innovate.</p>
          </div>
          <MainNav onNavigate={closeMenu} />
          <AccountNav onNavigate={closeMenu} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="border-b border-navy-700/80 bg-navy-900/55 px-4 py-3 text-sm leading-6 text-mist-300 sm:px-6">
            {PHASE_NOTICE}
          </div>
          <main id="main-content" tabIndex={-1} className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <Outlet />
          </main>
          <footer className="border-t border-navy-700/80 px-4 py-4 text-sm text-mist-500 sm:px-6">
            The Techies · GPL-3.0 · Local educational statistics software
          </footer>
        </div>
      </div>
    </div>
  )
}
