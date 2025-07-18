// src/App.tsx
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import Layout from './components/Layout'
import ArticlePage from './pages/ArticlePage'
import StudentsPage from './pages/StudentsPage'
import Home from './pages/Home'
import ParKoledzuPage from './pages/ParKoledzuPage'
import UznemsanaPage from './pages/UznemsanaPage'
import PageContent from './pages/PageContent'
import PageShellLayout from './pages/PageShellLayout'
import { CONTRAST_THEME } from './theme/contrastTheme'
import { useLocation } from 'react-router-dom'
import ParKoledzuAktualitatesPage from './pages/ParKoledzuAktualitatesPage'
import PieklustamibaPage from './pages/PieklustamibaPage'
import { ConsentProvider } from './state/ConsentContext'
import StudentuProgrammasPage from './pages/StudentuProgrammasPage'
import SpecialtyPage from './pages/SpecialtyPage'
import LandingView from './pages/LandingView'


function GlobalClickHandler({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const anchor = (e.target as HTMLElement)
        .closest("a[href]") as HTMLAnchorElement | null;
      const href = anchor?.getAttribute("href");

      if (anchor && href?.startsWith("/") && href !== location.pathname) {
        e.preventDefault();
        navigate(href);
      }
    };

    document.body.addEventListener("click", onClick);
    return () => document.body.removeEventListener("click", onClick);
  }, [navigate, location]);

  return <>{children}</>;
}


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
    <ConsentProvider>
    <div
      style={{
        backgroundColor: styles.bg,
        minHeight: '100vh',
      }}
    >
      <BrowserRouter>
      <GlobalClickHandler>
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
                  <Route path="/par-koledzu/aktualitates" element={<ParKoledzuAktualitatesPage />} />
                  <Route path="/studentiem/programmas" element={<StudentuProgrammasPage />} />
                  <Route path="/pieklustamiba" element={<PieklustamibaPage />} />
                  <Route path="/uznemsana/pec-pamatskolas" element={<LandingView />}/>  
                  <Route path="/uznemsana/:levelSlug/:category" element={<SpecialtyPage />} />
                  <Route element={<PageShellLayout />}>
                  <Route path="studentiem/:slug" element={<PageContent />} />
                  <Route path="par-koledzu/:slug" element={<PageContent />} />
                  <Route path="uznemsana/:slug" element={<PageContent />} />
                <Route path=":slug" element={<PageContent />} />
            </Route>
          </Route>
        </Routes>
        </GlobalClickHandler>
      </BrowserRouter>
    </div>
    </ConsentProvider>
  )
}
