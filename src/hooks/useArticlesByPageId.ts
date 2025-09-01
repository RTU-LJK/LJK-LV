import { useQuery } from "@tanstack/react-query"

export interface Article {
  id?: number
  page_id?: number | string | null
  title: string
  slug: string
  date?: string
  summary?: string
  coverImageUrl?: string
  image?: string | null
  published_from?: string | null
  categories?: Array<{ id?: number; name?: string; slug: string } | string> | string | null
  images?: any
  video?: any
}

type ApiList<T> = { data: T[]; meta?: any; links?: any } | T[]

const RAW_BASE =
  (import.meta as any).env?.VITE_API_URL ??
  (import.meta as any).env?.VITE_API_BASE ??
  ""
const BASE = String(RAW_BASE || "").replace(/\/+$/, "")

function buildUrl(path: string) {
  if (!BASE) return path
  if (/\/api$/i.test(BASE)) return `${BASE}${path.replace(/^\/api/, "")}`
  return `${BASE}${path}`
}

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers: { Accept: "application/json" } })
  if (!res.ok) {
    let msg = `${res.status} ${res.statusText}`
    try { const j = await res.json(); if (j?.message) msg = j.message } catch {}
    throw new Error(msg)
  }
  return res.json()
}

export function useArticleCategoriesQuery() {
  return useQuery({
    queryKey: ["articleCategories"],
    queryFn: async () => {
      const raw = await fetchJSON<ApiList<{ slug: string; name: string }>>(
        buildUrl("/api/frontend-article-categories")
      )
      const arr = Array.isArray((raw as any)?.data) ? (raw as any).data : Array.isArray(raw) ? (raw as any) : []
      const dict: Record<string, string> = {}
      for (const c of arr) if (c?.slug && c?.name) dict[c.slug] = c.name
      return dict
    },
    staleTime: 10 * 60_000,
  })
}

export function useArticlesByPageIdQuery(pageId: number | string) {
  return useQuery({
    queryKey: ["articles", { pageId }],
    queryFn: async () => {
      // Try big request first
      try {
        const raw = await fetchJSON<ApiList<Article>>(
          buildUrl(`/api/frontend-articles?sort=-published_from&page_id=${encodeURIComponent(String(pageId))}&limit=9999`)
        )
        const list: Article[] = Array.isArray((raw as any)?.data)
          ? (raw as any).data
          : Array.isArray(raw)
          ? (raw as any)
          : []
        if (list.length) return list
      } catch { /* fall through */ }

      // Fallback: paginate
      const all: Article[] = []
      let page = 1
      while (true) {
        const data: any = await fetchJSON<any>(
          buildUrl(`/api/frontend-articles?sort=-published_from&page_id=${encodeURIComponent(String(pageId))}&per_page=100&page=${page}`)
        )
        const items: Article[] = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : []
        all.push(...items)

        const meta = data?.meta
        const last = meta?.last_page ?? data?.last_page ?? null
        const cur = meta?.current_page ?? page
        const hasNext = Boolean(data?.links?.next)

        if ((last && cur >= last) || (!last && !hasNext && items.length < 100)) break
        page++
      }
      return all
    },
    select: (list) =>
      list
        .filter((a) => String(a.page_id) === String(pageId))
        .sort((a, b) => (Date.parse(b.published_from || "") || 0) - (Date.parse(a.published_from || "") || 0)),
  })
}
