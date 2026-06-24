import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useApp } from './context/AppContext'
import { Landing } from './pages/Landing'
import { Onboarding } from './pages/Onboarding'
import { Home } from './pages/Home'
import { Moves } from './pages/Moves'
import { MoveDetail } from './pages/MoveDetail'
import { LaunchKit } from './pages/LaunchKit'
import { Progress } from './pages/Progress'
import { Profile } from './pages/Profile'
import { ParentMode } from './pages/ParentMode'

/** Redirect to onboarding if there's no profile yet. */
function RequireProfile({ children }: { children: JSX.Element }) {
  const { profile } = useApp()
  if (!profile) return <Navigate to="/" replace />
  return children
}

export function App() {
  const { pathname } = useLocation()

  // Scroll the inner screen to top on route change
  useEffect(() => {
    const main = document.querySelector('main')
    if (main) main.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/home" element={<RequireProfile><Home /></RequireProfile>} />
      <Route path="/moves" element={<RequireProfile><Moves /></RequireProfile>} />
      <Route path="/move/:id" element={<RequireProfile><MoveDetail /></RequireProfile>} />
      <Route path="/kit" element={<RequireProfile><LaunchKit /></RequireProfile>} />
      <Route path="/kit/:id" element={<RequireProfile><LaunchKit /></RequireProfile>} />
      <Route path="/progress" element={<RequireProfile><Progress /></RequireProfile>} />
      <Route path="/profile" element={<RequireProfile><Profile /></RequireProfile>} />
      <Route path="/parent" element={<ParentMode />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
