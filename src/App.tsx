// src/App.tsx
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ArticlePage from './pages/ArticlePage'
import StudentsPage from './pages/StudentsPage'
import Home from './pages/Home'
import ParKoledzuPage from './pages/ParKoledzuPage'
import UznemsanaPage from './pages/UznemsanaPage'
import PageContent from './pages/PageContent'
import PageShellLayout from './pages/PageShellLayout'
import { CONTRAST_THEME } from './theme/contrastTheme'

export default function App() {

  const getContrastFromCookie = () => {
    const match = document.cookie.match(/(^|;) ?contrastMode=([^;]*)(;|$)/)
    return match ? match[2] : null
  }

  const [contrast, setContrast] = useState<string>(() => {
    const saved = getContrastFromCookie()
    const initial = saved || 'default'
    document.documentElement.setAttribute('data-contrast', initial)
    return initial
  })

  const handleContrastChange = (mode: string) => {
    document.documentElement.setAttribute('data-contrast', mode)
    document.cookie = `contrastMode=${mode}; path=/; max-age=${60 * 60 * 24 * 30}`
    setContrast(mode)
  }
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default

  return (
    <div
      style={{
        backgroundColor: styles.bg,
        minHeight: '100vh',
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route
            element={
              <Layout
                contrast={contrast}
                onContrastChange={handleContrastChange}
              />
            }
          >
            <Route path="/" element={<Home />} />
              <Route path="/aktualitates/:slug" element={<ArticlePage />} />
                <Route path="/par-koledzu" element={<ParKoledzuPage/>} />
                <Route path="/uznemsana" element={<UznemsanaPage/>} />
                <Route path="/studentiem" element={<StudentsPage/>} />
                <Route element={<PageShellLayout />}>
                <Route path="studentiem/:slug" element={<PageContent />} />
                <Route path=":slug" element={<PageContent />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}
