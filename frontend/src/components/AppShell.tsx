import { memo, useCallback, useEffect, useId, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { PHASE_NOTICE } from '../copy'
import { NAV_GROUPS } from '../nav'
import { useSession } from '../session/useSession'
import { Button } from './Button'
import { HealthStatus } from './HealthStatus'

function navClass(isActive: boolean): string {
  return `block rounded-xl px-3 py-1.5 text-sm transition-colors duration-150 lg:py-2 ${
    isActive
      ? 'bg-electric-500 font-semibold text-white shadow-[inset_3px_0_0_#d7e8ff]'
      : 'text-mist-100 hover:bg-navy-800 hover:text-white'
  }`
}

const MainNav = memo(function MainNav({ onNavigate }: { readonly onNavigate: () => void }) {
  return (
    <nav aria-label="Main" className="grid gap-3 px-3 py-3 lg:min-h-0 lg:flex-1 lg:gap-4 lg:overflow-y-auto lg:py-4">
      {NAV_GROUPS.map((group) => (
        <div key={group.id} className="grid gap-0.5">
          <p className="px-3 pb-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-mist-500">
            {group.label}
          </p>
          {group.items.map((item) => (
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
        </div>
      ))}
    </nav>
  )
})

function AccountNav({ onNavigate }: { readonly onNavigate: () => void }) {
  const { user, logout } = useSession()

  return (
    <div className="sticky bottom-0 mt-auto grid shrink-0 gap-1 border-t border-navy-700 bg-[#0b1728] px-3 py-3">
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
    </div>
  )
}

function BrandMark({ compact = false }: { readonly compact?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-xl bg-electric-500 text-sm font-bold text-white shadow-[0_10px_24px_-14px_rgb(31_104_224_/_0.95)]"
      >
        T
      </span>
      <div className="min-w-0">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-electric-300">
          The Techies
        </p>
        {compact ? (
          <p className="truncate font-semibold text-white">Stats Calc</p>
        ) : (
          <h1 className="text-[0.95rem] font-semibold leading-tight tracking-tight text-white sm:text-lg">
            The Techies Stats Calc
          </h1>
        )}
      </div>
    </div>
  )
}

export function AppShell() {
  const menuId = useId()
  const [menuOpen, setMenuOpen] = useState(false)
  const { user } = useSession()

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
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="app-topbar">
        <div className="min-w-0 shrink">
          <BrandMark />
        </div>
        <div className="hidden items-center gap-4 lg:flex">
          <HealthStatus />
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <p className="hidden max-w-48 truncate text-sm text-mist-300 sm:block" title={user ? user.username : undefined}>
            {user ? `Signed in as ${user.username}` : 'Signed out'}
          </p>
          <Button
            className="lg:hidden"
            variant="secondary"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Close menu' : 'Open menu'}
          </Button>
        </div>
      </header>

      <div className="app-body">
        <aside
          id={menuId}
          className={`app-rail ${menuOpen ? 'app-rail-open block border-b' : 'hidden lg:flex'}`}
        >
          <p className="px-6 pt-4 text-sm text-mist-300 lg:hidden">Explore. Build. Innovate.</p>
          <MainNav onNavigate={closeMenu} />
          <AccountNav onNavigate={closeMenu} />
          <div className="border-t border-navy-700 px-6 py-3 lg:hidden">
            <HealthStatus />
          </div>
        </aside>

        <div className="app-main flex min-w-0 flex-1 flex-col">
          <div className="border-b border-navy-700/70 bg-navy-900/40 px-4 py-3 text-sm leading-6 text-mist-300 sm:px-6">
            {PHASE_NOTICE}
          </div>
          <main
            id="main-content"
            tabIndex={-1}
            className="page-enter flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
          >
            <Outlet />
          </main>
          <footer className="border-t border-navy-700/70 px-4 py-4 text-sm text-mist-300 sm:px-6">
            The Techies · Explore. Build. Innovate. · GPL-3.0 · Local educational statistics software
          </footer>
        </div>
      </div>
    </div>
  )
}
