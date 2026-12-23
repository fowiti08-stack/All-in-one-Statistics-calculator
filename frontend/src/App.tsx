import { Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { AboutPage } from './pages/AboutPage'
import { DashboardPage } from './pages/DashboardPage'
import { GatedPage } from './pages/GatedPage'
import { ModulePlaceholderPage } from './pages/ModulePlaceholderPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { RecoverPage } from './pages/auth/RecoverPage'
import { RegisterPage } from './pages/auth/RegisterPage'
import { SignInPage } from './pages/auth/SignInPage'

function App() {
  return (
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
  )
}

export default App
