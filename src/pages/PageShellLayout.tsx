// src/pages/PageShellLayout.tsx
import { useMemo } from 'react'
import { useParams, Outlet } from 'react-router-dom'
import StickyHeader from '../components/global/StickyHeader'
import { useApi } from '../hooks/useApi' // <-- central hook
import { useContrast } from '../hooks/useContrast'
import { Loader } from '../components/global/Loader'
import ErrorFallback from '../components/global/ErrorFallback'

interface FrontendPage {
  slug: string
  title: string
  content: string
  category: string
  updatedAt: string // ISO string
}

type FrontendPageAPI =
  | { data: { slug: string; title: string; content: string; updated_at: string; category?: string } }
  | { slug: string; title: string; content: string; updated_at: string; category?: string }

export default function PageShellLayout() {
  const { slug, levelSlug } = useParams<{ slug?: string; levelSlug?: string }>()
  const { styles } = useContrast();

  const { data, isLoading, isFetching, error } = useApi<FrontendPageAPI, FrontendPage | null>(
    ['frontend-page', slug],
    slug ? `/frontend-pages/${encodeURIComponent(slug)}` : '',
    {
      enabled: Boolean(slug),
      select: (json): FrontendPage | null => {
        if (!json) return null
        const d = (json as any).data ?? json
        return {
          slug: d.slug,
          title: d.title,
          content: d.content,
          category: d.category ?? '',
          updatedAt: d.updated_at,
        }
      },
    }
  )

  const page = useMemo(() => data ?? null, [data])
  const showHeader = Boolean(slug || levelSlug)

  return (
    <div style={{ backgroundColor: styles.bg ?? '', minHeight: '90vh' }}>
      {showHeader && (
        <StickyHeader>
          {isLoading ? '' : page?.title ?? ''}
        </StickyHeader>
      )}

      <main
        style={{
          color: styles.text,
          backgroundColor: styles.bg ?? '',
          padding: '1rem',
        }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Basic loading & error states */}
          {error && (
            <div role="status">
              <ErrorFallback />
            </div>
          )}
          {!error && isLoading && (
              <div className="fixed inset-0 flex items-center justify-center ">
                <Loader text="Ielādē..." />
              </div>
          )}
          {!error && !isLoading && (
            <Outlet context={{ page, styles }} />
          )}
        </div>
      </main>

      {/* Optional small fetching indicator if you want */}
      {isFetching && !isLoading ? (
        <div className="fixed bottom-3 right-3 text-sm opacity-75">
          Atjauno saturu…
        </div>
      ) : null}
    </div>
  )
}
