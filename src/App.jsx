import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { GameProvider, useGame } from './state/GameContext'
import TitleScreen from './pages/TitleScreen'
import CaseArchive from './pages/CaseArchive'
import Investigation from './pages/Investigation'
import Report from './pages/Report'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'
import MaraApartment from './pages/MaraApartment'
import NorthpointLighthouse from './pages/NorthpointLighthouse'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function AppShell() {
  const { state } = useGame()

  useEffect(() => {
    document.documentElement.dataset.textSize = state.settings.textSize
    document.documentElement.dataset.reducedMotion = state.settings.reducedMotion ? 'true' : 'false'
  }, [state.settings])

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<TitleScreen />} />
        <Route path="/cases" element={<CaseArchive />} />
        <Route path="/case/the-last-frequency" element={<Investigation />} />
        <Route path="/case/the-last-frequency/apartment" element={<MaraApartment />} />
        <Route path="/case/the-last-frequency/lighthouse" element={<NorthpointLighthouse />} />
        <Route path="/case/the-last-frequency/report" element={<Report />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <GameProvider>
      <AppShell />
    </GameProvider>
  )
}
