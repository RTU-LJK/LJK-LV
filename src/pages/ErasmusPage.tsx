import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getArticleImageUrl } from '../utils/getArticleImageUrl'
import { CONTRAST_THEME } from '../theme/contrastTheme'

interface Article {
  title: string
  slug: string
  published_from?: string
  date?: string
  summary?: string
  coverImageUrl?: string
  image?: string
  categories?: { id: number; name: string; slug: string }[]
}

export default function ErasmusPage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute('data-contrast') || 'default'
  )
  const [searchParams, setSearchParams] = useSearchParams()

  const ARTICLES_PER_PAGE = 10
  const currentPage = parseInt(searchParams.get('page') || '1', 10)
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE)
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default

  useEffect(() => {
    const obs = new MutationObserver(() =>
      setContrast(
        document.documentElement.getAttribute('data-contrast') || 'default'
      )
    )
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-contrast'],
    })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    setLoading(true)
    fetch(`${import.meta.env.VITE_API_URL}/frontend-articles?category=Erasmus+`)
      .then((r) => r.json())
      .then((data) => {
        setArticles(data.data || [])
        setLoading(false)
      })
      .catch(() => {
        setError('Neizdevās ielādēt Erasmus+ rakstus.')
        setLoading(false)
      })
  }, [])

  const startIdx = (currentPage - 1) * ARTICLES_PER_PAGE
  const visibleArticles = articles.slice(startIdx, startIdx + ARTICLES_PER_PAGE)

  const goToPage = (newPage: number) => {
  if (newPage === 1) {
    setSearchParams({})
  } else {
    setSearchParams({ page: String(newPage) })
  }
  window.scrollTo({ top: 0, behavior: 'instant' })
}


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: styles.bg, color: styles.text }}>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center"
        style={{ backgroundColor: styles.bg, color: styles.text }}>
        <p>{error}</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-4"
      style={{ backgroundColor: styles.bg, color: styles.text }}>
      <h1 className="text-2xl font-bold mb-10 mt-4">Erasmus+</h1>

      <ul className="space-y-4">
        {visibleArticles.map((article) => {
          const imgUrl = article.coverImageUrl ?? (article.image && getArticleImageUrl(article.image))
          return (
            <li key={article.slug} className="border-b pb-4 flex gap-4 items-start"
              style={{ borderColor: styles.text }}>
              {imgUrl ? (
                <img src={imgUrl} alt={article.title}
                  className="w-20 h-20 object-cover rounded shadow-sm flex-shrink-0"
                  style={{ backgroundColor: styles.bg2 }} />
              ) : (
                <div className="w-20 h-20 rounded flex-shrink-0"
                  style={{ backgroundColor: styles.bg2 }} />
              )}
              <div>
                <Link to={`/par-koledzu/erasmus/${article.slug}`}
                  className="text-lg font-semibold hover:underline"
                  style={{ color: styles.text }}>
                  {article.title}
                </Link>
                {(article.published_from || article.date) && (
                  <div className="text-sm mt-1" style={{ color: styles.info }}>
                    {article.published_from || article.date}
                  </div>
                )}
                {article.summary && (
                  <div className="text-sm mt-1" style={{ color: styles.text }}>
                    {article.summary}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ul>

      {articles.length > 0 && (
        <div className="flex justify-between items-center mt-6 mb-12">
          <button
            className="px-4 py-2 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: styles.bg2, color: styles.text }}
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}>
            Iepriekšējais
          </button>

          <span style={{ color: styles.text }}>
            Lapa {currentPage} no {totalPages}
          </span>

          <button
            className="px-4 py-2 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: styles.bg2, color: styles.text }}
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}>
            Nākamais
          </button>
        </div>
      )}

      {articles.length === 0 && (
        <p className="mt-8 text-center" style={{ color: styles.text }}>
          Šobrīd nav pieejami raksti ar “Erasmus+” tagu.
        </p>
      )}
    </div>
  )
}
