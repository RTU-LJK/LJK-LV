// src/pages/PageShellLayout.tsx
import { useState, useEffect, useCallback, useRef } from 'react'
import { useParams, useNavigate, Outlet } from 'react-router-dom'
import { CONTRAST_THEME } from '../theme/contrastTheme'

interface FrontendPage {
  slug: string
  title: string
  content: string
}

export default function PageShellLayout() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  // Load cache from localStorage for persistence across refresh
  const initialCache: Record<string, FrontendPage> = (() => {
    try {
      const stored = localStorage.getItem('pageCache')
      return stored ? JSON.parse(stored) : {}
    } catch {
      return {}
    }
  })()

  // State: cache and currentSlug
  const [pageCache, setPageCache] = useState<Record<string, FrontendPage>>(initialCache)
  const [currentSlug, setCurrentSlug] = useState<string | null>(
    slug && initialCache[slug] ? slug : null
  )

  const abortRef = useRef<AbortController | null>(null)
  const page = currentSlug ? pageCache[currentSlug] : null

  // Theme styling
  const contrast = document.documentElement.getAttribute('data-contrast') || 'default'
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default
  useEffect(() => {
    document.body.style.backgroundColor = styles.bg ?? ''
  }, [styles.bg])

  // Save cache to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('pageCache', JSON.stringify(pageCache))
    } catch {}
  }, [pageCache])

  // Fetch logic: reload from network in background
  const fetchAndCache = useCallback((slug: string) => {
    abortRef.current?.abort()
    const ctr = new AbortController()
    abortRef.current = ctr
    fetch(
      `${import.meta.env.VITE_API_URL}/frontend-pages/${encodeURIComponent(slug)}`,
      { signal: ctr.signal }
    )
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((json: any) => {
        const d = json.data ?? json
        const loaded: FrontendPage = { slug: d.slug, title: d.title, content: d.content }
        setPageCache(cache => ({ ...cache, [slug]: loaded }))
        requestAnimationFrame(() => setCurrentSlug(slug))
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          console.error('Page fetch error:', err)
        }
      })
  }, [])

  // On slug change or initial mount
  useEffect(() => {
    if (!slug) return
    if (pageCache[slug]) {
      setCurrentSlug(slug)
    }
  }, [slug])

  // Only revalidate in background if not already cached
  useEffect(() => {
    if (!slug) return
    if (!pageCache[slug]) {
      fetchAndCache(slug)
    }
  }, [slug, pageCache, fetchAndCache])

  // Intercept internal links to use SPA navigation
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)
        .closest('a[href]') as HTMLAnchorElement | null
      if (a && a.getAttribute('href')?.startsWith('/')) {
        e.preventDefault()
        navigate(a.getAttribute('href')!)
      }
    }
    document.body.addEventListener('click', onClick)
    return () => document.body.removeEventListener('click', onClick)
  }, [navigate])

  return (
    <div style={{ backgroundColor: styles.bg ?? '', minHeight: '100vh' }}>
      {/* Sticky header below global banner */}
      <header
        style={{
          position: 'sticky',
          top: '80px',
          zIndex: 10,
          backgroundColor: styles.element ?? ''
        }}
      >
        <div
          className="max-w-[1000px] mx-auto px-4 flex items-center justify-start"
          style={{ height: '2.9rem' }}
        >
          <h1
            className="font-bold text-md uppercase text-left"
            style={{ color: styles.buttonText ?? '', paddingLeft: '1rem' }}
          >
            {page?.title || '…'}
          </h1>
        </div>
      </header>

      <main
        style={{ color: styles.text, backgroundColor: styles.bg ?? '', padding: '1rem' }}
      >
        <div className="max-w-6xl mx-auto">
          {page && (
            <Outlet context={{ page, styles }} />
          )}
        </div>
      </main>
    </div>
  )
}
