// src/pages/PageShellLayout.tsx
import { useState, useEffect, useCallback, useRef } from 'react'
import { useParams, Outlet } from 'react-router-dom'
import { CONTRAST_THEME } from '../theme/contrastTheme'

interface FrontendPage {
  slug: string
  title: string
  content: string
  category: string
}

export default function PageShellLayout() {
  // grab both params so we know when we're on a deeper page
  const { slug, levelSlug } = useParams<{ slug?: string; levelSlug?: string }>()

  // Load cache from localStorage
  const initialCache: Record<string, FrontendPage> = (() => {
    try {
      const stored = localStorage.getItem('pageCache')
      return stored ? JSON.parse(stored) : {}
    } catch {
      return {}
    }
  })()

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

  useEffect(() => {
    try {
      localStorage.setItem('pageCache', JSON.stringify(pageCache))
    } catch {}
  }, [pageCache])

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
        const loaded: FrontendPage = {
          slug: d.slug, title: d.title, content: d.content,
          category: ''
        }
        setPageCache(c => ({ ...c, [slug]: loaded }))
        requestAnimationFrame(() => setCurrentSlug(slug))
      })
      .catch(err => {
        if (err.name !== 'AbortError') console.error('Page fetch error:', err)
      })
  }, [])

  useEffect(() => {
    if (!slug) return
    if (pageCache[slug]) {
      setCurrentSlug(slug)
    }
  }, [slug, pageCache])

  useEffect(() => {
    if (!slug) return
    if (!pageCache[slug]) {
      fetchAndCache(slug)
    }
  }, [slug, pageCache, fetchAndCache])

  // only show the sticky header on deeper pages
  const showHeader = Boolean(slug || levelSlug)
  return (
    <div style={{ backgroundColor: styles.bg ?? '', minHeight: '100vh' }}>
      {showHeader && (
        <header
          style={{
            position: 'sticky',
            top: '80px',
            zIndex: 10,
            backgroundColor: styles.element ?? '',
          }}
        >
          <div
            className="max-w-[1000px] mb-6 mx-auto flex items-center justify-start"
            style={{ height: '2.9rem' }}
          >
            <h1
              className="font-bold text-md uppercase text-left"
              style={{ color: styles.buttonText ?? '', paddingLeft: '1rem' }}
            >
              {page?.title ?? '…'}
            </h1>
          </div>
        </header>
      )}

      <main
        style={{
          color: styles.text,
          backgroundColor: styles.bg ?? '',
          padding: '1rem',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <Outlet context={{ page, styles }} />
        </div>
      </main>
    </div>
  )
}
