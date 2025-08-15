// src/App.tsx
import React from 'react'
import {
  createBrowserRouter,
  RouterProvider,
  type RouteObject,
} from 'react-router-dom'
import { ConsentProvider } from './state/ConsentContext'
import Layout from './components/Layout'
import PageShellLayout from './pages/PageShellLayout'
import Home from './pages/Home'
import ArticlePage from './pages/ArticlePage'
import ParKoledzuPage from './pages/ParKoledzuPage'
import ParKoledzuAktualitatesPage from './pages/ParKoledzuAktualitatesPage'
import StudentsPage from './pages/StudentsPage'
import StudentuProgrammasPage from './pages/StudentuProgrammasPage'
import PieklustamibaPage from './pages/PieklustamibaPage'
import UznemsanaPage from './pages/UznemsanaPage'
import PageContent from './pages/PageContent'
import { CONTRAST_THEME } from './theme/contrastTheme'
import PageScrollRestoration from './components/elements/PageScrollRestoration'
import PecPamatskolasPage from './pages/PecPamatskolasPage'
import PecVidusskolasPage from './pages/PecVidusskolasPage'
import PecJurskolasPage from './pages/PecJurskolasPage'
import SpecialtyPage from './pages/SpecialtyPage'
import ErasmusPage from './pages/ErasmusPage'
import ProjektuPage from './pages/ProjektuPage'
import ErrorPage from './pages/ErrorPage'
import UznemsanasRezultati from './pages/UznemsanasRezultati'
import CenradisPage from './pages/CenradisPage'


export default function App() {
  
  const getContrast = () =>
    document.cookie.match(/(?:^|;\s*)contrastMode=([^;]+)/)?.[1] ?? 'default'
  const [contrast, setContrast] = React.useState<string>(() => {
    const c = getContrast()
    document.documentElement.dataset.contrast = c
    return c
  })
  const handleContrastChange = (mode: string) => {
    document.documentElement.dataset.contrast = mode
    document.cookie = `contrastMode=${mode};path=/;max-age=${60 * 60 * 24 * 30}`
    setContrast(mode)
  }
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default

  const routes: RouteObject[] = [
    {
      path: '/',
      element: (
        <PageScrollRestoration>
          <Layout contrast={contrast} onContrastChange={handleContrastChange} />
        </PageScrollRestoration>
      ),
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <Home /> },

  
        { path: 'par-koledzu/aktualitates/:slug', element: <ArticlePage /> },

        // --- EXISTING STATIC ROUTES ---
        { path: 'erasmus/:slug', element: <ArticlePage /> },
        { path: 'par-koledzu/cenradis', element: <CenradisPage /> },
        { path: 'par-koledzu/aktualitates', element: <ParKoledzuAktualitatesPage /> },
        { path: 'par-koledzu/erasmus', element: <ErasmusPage /> },
        { path: 'par-koledzu/erasmus/:slug', element: <ArticlePage /> },
        { path: 'par-koledzu/projekti', element: <ProjektuPage /> },
        { path: 'par-koledzu/projekti/:slug', element: <ArticlePage /> },
        { path: 'par-koledzu', element: <ParKoledzuPage /> },

        // Keep generic routes AFTER the explicit ones
        { path: 'par-koledzu/:slug', element: <PageShellLayout/>, children: [{index: true, element: <PageContent/>}]},
        { path: 'studentiem/programmas', element: <StudentuProgrammasPage /> },
        { path: 'studentiem', element: <StudentsPage /> },
        { path: 'studentiem/:slug', element: <PageShellLayout/>, children: [{index: true, element: <PageContent/>}]},
        { path: 'pieklustamiba', element: <PieklustamibaPage /> },
        { path: 'uznemsana/rezultati', element: <UznemsanasRezultati /> },
        { path: 'uznemsana/pec-pamatskolas', element: <PecPamatskolasPage /> },
        { path: 'uznemsana/pec-vidusskolas', element: <PecVidusskolasPage /> },
        { path: 'uznemsana/pec-jurskolas', element: <PecJurskolasPage /> },
        { path: 'uznemsana/:slug/:category', element: <SpecialtyPage /> },
        { path: 'uznemsana', element: <UznemsanaPage /> },

        // Generic catch-all page route LAST
        {
          path: ':slug',
          element: <PageShellLayout />,
          children: [{ index: true, element: <PageContent /> }],
        },
      ],
    },
    { path: '*', element: <ErrorPage /> },
  ]

  const router = createBrowserRouter(routes)

  return (
    <ConsentProvider>
      <div style={{ background: styles.bg, minHeight: '100vh' }}>
        <RouterProvider router={router} />
      </div>
    </ConsentProvider>
  )
}
