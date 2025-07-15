import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getArticleImageUrl } from '../utils/getArticleImageUrl';
import { CONTRAST_THEME } from '../theme/contrastTheme';

interface Article {
  title: string;
  slug: string;
  date?: string;
  summary?: string;
  coverImageUrl?: string;
  image?: string;
  published_from?: string;
  categories?: { id: number; name: string; slug: string }[];
}

export default function ParKoledzuAktualitatesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const ARTICLES_PER_PAGE = 7;
  const API_URL = import.meta.env.VITE_API_URL;

  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute('data-contrast') || 'default'
  );
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setContrast(document.documentElement.getAttribute('data-contrast') || 'default')
    );
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-contrast'],
    });
    return () => obs.disconnect();
  }, []);
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  useEffect(() => {
    fetch(`${API_URL}/frontend-articles`)
      .then((r) => r.json())
      .then((data) => {
        const all = data.data || [];
        // Helper to parse DD.MM.YYYY or ISO
        const parseDate = (d?: string) => {
          if (!d) return 0;
          if (/^\d{2}\.\d{2}\.\d{4}$/.test(d)) {
            const [day, month, year] = d.split('.')
            return new Date(`${year}-${month}-${day}`).getTime();
          }
          return new Date(d).getTime();
        };
        // Separate articles with and without a date
        const withDate = all.filter((a: Article) => a.published_from || a.date);
        const withoutDate = all.filter((a: Article) => !a.published_from && !a.date);
        // Sort by parsed date descending
        withDate.sort((a: Article, b: Article) => {
          const da = parseDate(a.published_from || a.date);
          const db = parseDate(b.published_from || b.date);
          return db - da;
        });
        setArticles([...withDate, ...withoutDate]);
        setLoading(false);
      })
      .catch(() => {
        setError('Neizdevās ielādēt rakstus.');
        setLoading(false);
      });
  }, [API_URL]);

  if (loading) return <div></div>;
  if (error) return <div>{error}</div>;

  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);
  const startIdx = (page - 1) * ARTICLES_PER_PAGE;
  const endIdx = startIdx + ARTICLES_PER_PAGE;
  const visibleArticles = articles.slice(startIdx, endIdx);

  return (
    <div className="max-w-4xl mx-auto p-4" style={{ backgroundColor: styles.bg, color: styles.text }}>
      <h1 className="text-2xl font-bold mb-10 mt-4" style={{ color: styles.text }}>{'Aktualitātes'}</h1>
      <ul className="space-y-4">
        {visibleArticles.map((article) => {
          const imgUrl = article.coverImageUrl ?? (article.image ? getArticleImageUrl(article.image) : undefined);
          return (
            <li key={article.slug} className="border-b pb-4 flex gap-4 items-start" style={{ borderColor: styles.text }}>
              {imgUrl ? (
                <img
                  src={imgUrl}
                  alt={article.title}
                  className="w-20 h-20 object-cover rounded shadow-sm flex-shrink-0"
                  style={{ backgroundColor: styles.bg2 }}
                />
              ) : (
                <div className="w-20 h-20 rounded flex-shrink-0" style={{ backgroundColor: styles.bg2 }} />
              )}
              <div>
                <Link to={`/aktualitates/${article.slug}`} className="text-lg font-semibold hover:underline" style={{ color: styles.text }}>
                  {article.title}
                </Link>
                {/* Date */}
                {(article.published_from || article.date) && (
                  <div className="text-sm mt-1" style={{ color: styles.info }}>
                    {article.published_from || article.date}
                  </div>
                )}
                {/* Categories */}
                {article.categories && article.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {Array.from(new Map(article.categories.map(cat => [cat.id, cat])).values()).map((cat) => (
                      <span
                        key={cat.id}
                        className="inline-block text-xs px-2 py-1 rounded"
                        style={{ backgroundColor: styles.bg2, color: styles.info }}
                      >
                        {cat.name}
                      </span>
                    ))}
                  </div>
                )}
                {article.summary && <div className="text-sm mt-1" style={{ color: styles.text }}>{article.summary}</div>}
              </div>
            </li>
          );
        })}
      </ul>
      {/* Pagination controls */}
      <div className="flex justify-between items-center mt-6 mb-12">
        <button
          className="px-4 py-2 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ backgroundColor: styles.bg2, color: styles.text }}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Iepriekšējais
        </button>
        <span style={{ color: styles.text }}>lapa {page} no {totalPages}</span>
        <button
          className="px-4 py-2 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ backgroundColor: styles.bg2, color: styles.text }}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
        >
          Nākamais
        </button>
      </div>
    </div>
  );
}
