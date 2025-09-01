// ParKoledzuAktualitatesPage.tsx
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getArticleImageUrl } from '../utils/getArticleImageUrl'
import { useContrast } from '../hooks/useContrast'
import { Camera, Video } from 'lucide-react'
import { hasGallery, hasVideo } from '../utils/articleMedia'

type RawCategory = { id?: number; name?: string; slug: string } | string
type NormalizedCategory = { id?: number; name?: string; slug: string }

interface Article {
  id?: number
  title: string
  slug: string
  date?: string
  summary?: string
  coverImageUrl?: string
  image?: string | null
  published_from?: string | null
  categories?: RawCategory[] | string | null
  images?: Record<string, { image: string; description?: string }> | Array<{ image: string; description?: string }> | null
  video?: Array<{ link: string; description?: string }> | string | null // allow string for resilience
}

type ApiList<T> = { data: T[]; meta?: any; links?: any } | T[]
type CategoryDict = Record<string, string>

const RAW_BASE =
  (import.meta as any).env?.VITE_API_URL ??
  (import.meta as any).env?.VITE_API_BASE ??
  ''
const BASE = String(RAW_BASE || '').replace(/\/+$/, '')

function buildUrl(path: string) {
  if (!BASE) return path
  if (/\/api$/i.test(BASE)) return `${BASE}${path.replace(/^\/api/, '')}`
  return `${BASE}${path}`
}

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers: { Accept: 'application/json' } })
  const ct = res.headers.get('content-type') || ''
  if (!ct.includes('application/json')) {
    const text = await res.text()
    throw new Error(`Expected JSON from ${url}, got ${res.status}. First bytes: ${text.slice(0, 120)}…`)
  }
  if (!res.ok) {
    const problem = await res.json().catch(() => ({}))
    throw new Error(problem?.message || `Request failed: ${res.status}`)
  }
  return res.json()
}

function normalizeCategories(raw: Article['categories']): NormalizedCategory[] {
  if (!raw) return []
  if (Array.isArray(raw)) {
    if (raw.length === 0) return []
    if (typeof raw[0] === 'string') {
      return (raw as string[]).map((slug) => ({ slug }))
    }
    return (raw as NormalizedCategory[]).filter((c) => typeof c?.slug === 'string' && c.slug.length)
  }
  if (typeof raw === 'string') {
    const s = raw.trim()
    if (!s) return []
    try {
      const parsed = JSON.parse(s)
      if (Array.isArray(parsed)) return normalizeCategories(parsed as any)
    } catch {
      return [{ slug: s }]
    }
  }
  return []
}

export default function ParKoledzuAktualitatesPage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [catDict, setCatDict] = useState<CategoryDict>({})

  const ARTICLES_PER_PAGE = 7
  const { styles } = useContrast()

  const [searchParams, setSearchParams] = useSearchParams()
  const urlPage = parseInt(searchParams.get('page') || '1')
  const page = isNaN(urlPage) || urlPage < 1 ? 1 : urlPage

  const goToPage = (newPage: number) => {
    if (newPage === 1) {
      setSearchParams({})
    } else {
      setSearchParams({ page: String(newPage) })
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  async function fetchAllArticles(baseQuery: string): Promise<Article[]> {
    try {
      const unpagedUrl = buildUrl(`/api/frontend-articles?${baseQuery}&limit=9999`)
      const data = await fetchJSON<ApiList<Article>>(unpagedUrl)
      const list: Article[] = Array.isArray((data as any)?.data)
        ? (data as any).data
        : Array.isArray(data)
        ? (data as any)
        : []
      if (list.length) return list
    } catch {}

    const all: Article[] = []
    let page = 1
    while (true) {
      const url = buildUrl(`/api/frontend-articles?${baseQuery}&per_page=100&page=${page}`)
      const data = await fetchJSON<any>(url)
      const items: Article[] = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []
      all.push(...items)

      const meta = data?.meta
      const links = data?.links
      const last = meta?.last_page ?? data?.last_page ?? null
      const current = meta?.current_page ?? page
      const hasNextLink = Boolean(links?.next)

      if (last && current >= last) break
      if (!last && !hasNextLink && items.length < 1) break
      if (!last && !hasNextLink && items.length < 100) break

      page += 1
    }
    return all
  }

  useEffect(() => {
    let cancelled = false
    async function run() {
      setLoading(true)
      setError(null)
      try {
        try {
          const catRes = await fetchJSON<ApiList<{ slug: string; name: string }>>(
            buildUrl('/api/frontend-article-categories')
          )
          const items: { slug: string; name: string }[] = Array.isArray((catRes as any)?.data)
            ? (catRes as any).data
            : Array.isArray(catRes)
            ? (catRes as any)
            : []
          const dict: CategoryDict = {}
          for (const c of items) if (c?.slug && c?.name) dict[c.slug] = c.name
          if (!cancelled) setCatDict(dict)
        } catch {}

        const list = await fetchAllArticles('sort=-published_from')
        list.sort((a, b) => {
          const da = a.published_from ? Date.parse(a.published_from) : 0
          const db = b.published_from ? Date.parse(b.published_from) : 0
          return db - da
        })
        if (!cancelled) setArticles(list)
      } catch (e: any) {
        if (!cancelled) setError(e?.message || 'Neizdevās ielādēt rakstus.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [])

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(articles.length / ARTICLES_PER_PAGE)),
    [articles.length]
  )
  const startIdx = (page - 1) * ARTICLES_PER_PAGE
  const endIdx = startIdx + ARTICLES_PER_PAGE
  const visibleArticles = useMemo(() => articles.slice(startIdx, endIdx), [articles, startIdx, endIdx])

  if (loading) return <div className="min-h-screen flex-1 flex items-center justify-center"></div>
  if (error) return <div>{error}</div>

  return (
    <div className="mx-auto p-4" style={{ maxWidth: 1200, backgroundColor: styles.bg, color: styles.text }}>
      <h1 className="text-2xl font-bold mb-10 mt-4" style={{ color: styles.text }}>
        Aktualitātes
      </h1>

      <ul className="space-y-5">
        {visibleArticles.map((article) => {
          const imgUrl =
            article.coverImageUrl ?? (article.image ? getArticleImageUrl(article.image) : undefined)

          const cats = normalizeCategories(article.categories)
          const uniqueCats = Array.from(
            new Map(
              cats.map((c) => [
                c.slug,
                { id: c.id, slug: c.slug, name: c.name ?? catDict[c.slug] ?? c.slug },
              ])
            ).values()
          )

          const dateText = article.published_from
            ? new Intl.DateTimeFormat('lv-LV', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                timeZone: 'Europe/Riga',
              }).format(new Date(article.published_from))
            : article.date

          const gallery = hasGallery(article.images)
          const video   = hasVideo(article.video ?? (article as any).videos) // fallback to legacy
          const badgeBg = '#1B6250'
          const badgeFg = '#FFFFFF'

          return (
            <li
              key={article.slug}
              className="pb-5 border-b"
              style={{ borderColor: `${styles.text}33` }}
            >
              {/* Grid row: fixed thumb col + flexible content col */}
              <div
                className="grid gap-4 items-start"
                style={{ gridTemplateColumns: '128px 1fr' }}
              >
                {/* Thumb (relative to place badges) */}
                <div className="relative">
                  {imgUrl ? (
                    <img
                      src={imgUrl}
                      alt={article.title}
                      className="w-[128px] h-[96px] object-cover rounded shadow-sm"
                      style={{ backgroundColor: styles.bg2 }}
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="w-[128px] h-[96px] rounded"
                      style={{ backgroundColor: styles.bg2 }}
                    />
                  )}

                  {(gallery || video) && (
                    <div className="absolute top-1 right-1 flex items-center gap-1">
                      {gallery && (
                        <div
                          className="rounded-full p-1 shadow"
                          style={{ background: badgeBg, color: badgeFg, border: '1px solid #FFFFFF20' }}
                          title="Papildu attēlu galerija"
                          aria-label="Papildu attēlu galerija"
                        >
                          <Camera size={14} />
                        </div>
                      )}
                      {video && (
                        <div
                          className="rounded-full p-1 shadow"
                          style={{ background: badgeBg, color: badgeFg, border: '1px solid #FFFFFF20' }}
                          title="Video"
                          aria-label="Video"
                        >
                          <Video size={14} />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div>
                  <Link
                    to={`/par-koledzu/aktualitates/${article.slug}`}
                    className="font-semibold hover:underline"
                    style={{ color: styles.text, fontSize: 18, lineHeight: 1.35 }}
                  >
                    {article.title}
                  </Link>

                  {dateText && (
                    <div className="text-sm mt-1" style={{ color: styles.info }}>
                      {dateText}
                    </div>
                  )}

                  {uniqueCats.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {uniqueCats.map((cat) => (
                        <span
                          key={cat.slug}
                          className="inline-block text-xs px-2 py-1 rounded"
                          style={{ backgroundColor: styles.bg2, color: styles.info }}
                          title={cat.slug}
                        >
                          {cat.name}
                        </span>
                      ))}
                    </div>
                  )}

                  {article.summary && (
                    <div className="text-sm mt-2" style={{ color: styles.text }}>
                      {article.summary}
                    </div>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="flex justify-between items-center mt-8 mb-12">
        <button
          className="px-4 py-2 rounded cursor-pointer hover:scale-102 disabled:hover:scale-100 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ backgroundColor: styles.element, color: styles.buttonText }}
          onClick={() => goToPage(Math.max(1, page - 1))}
          disabled={page === 1}
        >
          ← Iepriekšējā
        </button>
        <span style={{ color: styles.text }}>
          lapa {page} no {totalPages}
        </span>
        <button
          className="px-4 py-2 rounded cursor-pointer hover:scale-102 disabled:hover:scale-100 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ backgroundColor: styles.element, color: styles.buttonText }}
          onClick={() => goToPage(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
        >
          Nākamā →
        </button>
      </div>
    </div>
  )
}
