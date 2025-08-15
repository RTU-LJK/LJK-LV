import { Link, useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import { getArticleImageUrl } from "../utils/getArticleImageUrl";
import { useApi } from "../hooks/useApi";
import { useContrast } from "../hooks/useContrast";
import { apiPath } from "../utils/apiPath";
import type { ArticleListItem as Article, ApiMeta, ApiPage } from "../types/article";

const ARTICLES_PER_PAGE = 10;

export default function ErasmusPage() {
  const { styles } = useContrast();

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Math.max(1, parseInt(searchParams.get("page") || "1", 10));

  // Build path via helper (no manual string concat)
  const path = useMemo(
    () =>
      apiPath("/frontend-articles", {
        category: "Erasmus+",
        page: currentPage,
        per_page: ARTICLES_PER_PAGE,
      }),
    [currentPage]
  );

  // Unified fetch via useApi (same pattern as other pages)
  const {
    data,
    isLoading,
    isFetching,
    error,
  } = useApi<ApiPage<Article>, { items: Article[]; meta?: ApiMeta }>(
    ["frontend-articles", { category: "Erasmus+", page: currentPage, per_page: ARTICLES_PER_PAGE }],
    path,
    {
      select: (raw) =>
        Array.isArray(raw)
          ? { items: raw, meta: undefined }
          : { items: raw.data ?? [], meta: raw.meta },
      staleTime: 5 * 60 * 1000,
      refetchOnMount: "always",
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    }
  );

  const items = data?.items ?? [];
  const totalPages =
    data?.meta?.last_page ?? Math.max(1, Math.ceil(items.length / ARTICLES_PER_PAGE));

  const goToPage = (newPage: number) => {
    const safe = Math.min(Math.max(1, newPage), totalPages);
    if (safe === 1) setSearchParams({});
    else setSearchParams({ page: String(safe) });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  if (isLoading && !items.length) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: styles.bg, color: styles.text }}
      />
    );
  }

  if (error) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: styles.bg, color: styles.text }}
      >
        <p>{(error as any)?.message ?? "Neizdevās ielādēt Erasmus+ rakstus."}</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen max-w-4xl mx-auto p-4"
      style={{ backgroundColor: styles.bg, color: styles.text }}
      aria-busy={isFetching ? "true" : "false"}
    >
      <h1 className="text-2xl font-bold mb-10 mt-4">Erasmus+</h1>

      {isFetching && (
        <div>
        </div>
      )}

      <ul className="space-y-4">
        {items.map((article) => {
          const imgUrl =
            article.coverImageUrl ??
            (article.image ? getArticleImageUrl(article.image) : undefined);

          return (
            <li
              key={article.slug}
              className="border-b pb-4 flex gap-4 items-start"
              style={{ borderColor: styles.text }}
            >
              {imgUrl ? (
                <img
                  src={imgUrl}
                  alt={article.title}
                  className="w-20 h-20 object-cover rounded shadow-sm flex-shrink-0"
                  style={{ backgroundColor: styles.bg2 }}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div
                  className="w-20 h-20 rounded flex-shrink-0"
                  style={{ backgroundColor: styles.bg2 }}
                />
              )}

              <div>
                <Link
                  to={`/par-koledzu/erasmus/${article.slug}`}
                  className="text-lg font-semibold hover:underline"
                  style={{ color: styles.text }}
                >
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
          );
        })}
      </ul>

      {!!items.length && (
        <div className="flex justify-between items-center mt-6 mb-12">
          <button
            className="px-4 py-2 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: styles.bg2, color: styles.text }}
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Iepriekšējais
          </button>

          <span style={{ color: styles.text }}>
            Lapa {data?.meta?.current_page ?? currentPage} no {totalPages}
          </span>

          <button
            className="px-4 py-2 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: styles.bg2, color: styles.text }}
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Nākamais
          </button>
        </div>
      )}

      {!items.length && !isLoading && (
        <p className="mt-8 text-center" style={{ color: styles.text }}>
          Šobrīd nav pieejami raksti ar “Erasmus+” tagu.
        </p>
      )}
    </div>
  );
}
