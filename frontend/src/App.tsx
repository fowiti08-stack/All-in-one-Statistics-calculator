import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { DashboardPage } from './pages/DashboardPage'

const AboutPage = lazy(() => import('./pages/AboutPage').then((mod) => ({ default: mod.AboutPage })))
const GatedPage = lazy(() => import('./pages/GatedPage').then((mod) => ({ default: mod.GatedPage })))
const ModulePlaceholderPage = lazy(() =>
  import('./pages/ModulePlaceholderPage').then((mod) => ({ default: mod.ModulePlaceholderPage })),
)
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage })),
)
const RecoverPage = lazy(() =>
  import('./pages/auth/RecoverPage').then((mod) => ({ default: mod.RecoverPage })),
)
const RegisterPage = lazy(() =>
  import('./pages/auth/RegisterPage').then((mod) => ({ default: mod.RegisterPage })),
)
const SignInPage = lazy(() =>
  import('./pages/auth/SignInPage').then((mod) => ({ default: mod.SignInPage })),
)

function App() {
  return (
    <Suspense fallback={<p className="px-6 py-8 text-sm text-mist-300">Loading…</p>}>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/descriptive" element={<ModulePlaceholderPage />} />
          <Route path="/grouped-data" element={<ModulePlaceholderPage />} />
          <Route path="/probability" element={<ModulePlaceholderPage />} />
          <Route path="/distributions" element={<ModulePlaceholderPage />} />
          <Route path="/hypothesis-testing" element={<ModulePlaceholderPage />} />
          <Route path="/correlation-regression" element={<ModulePlaceholderPage />} />
          <Route path="/visualization" element={<ModulePlaceholderPage />} />
          <Route
            path="/datasets"
            element={
              <GatedPage
                title="My Datasets"
                description="Saved datasets require sign-in and belong only to the signed-in person."
              />
            }
          />
          <Route
            path="/history"
            element={
              <GatedPage
                title="Calculation History"
                description="Saved calculations require sign-in and belong only to the signed-in person."
              />
            }
          />
          <Route
            path="/settings"
            element={
              <GatedPage
                title="Settings"
                description="Account settings require sign-in and belong only to the signed-in person."
              />
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/recover" element={<RecoverPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
