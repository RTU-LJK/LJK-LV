// src/pages/ArticlePage.tsx
import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import { getArticleImageUrl } from "../utils/getArticleImageUrl";
import { FacebookFeed } from "../components/FacebookFeed";
import { useApi } from "../hooks/useApi"; // unified data layer
import { useContrast } from "../hooks/useContrast";

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface RelatedArticle {
  slug: string;
  title: string;
  image_url?: string | null;
  published_from?: string | null; // <-- allow null
  categories: Category[];
}

interface Article {
  slug: string;
  title: string;
  content: string;
  excerpt?: string;
  published_from?: string | null; // dd.mm.yyyy (display)
  image?: string | null;
  coverImageUrl?: string | null;
  categories: Category[];
  category_ids?: number[];
}

// Helpers
const parseDisplayDate = (raw: unknown): string | null => {
  // Accept "dd.mm.yyyy", ISO, or { date: "..."} from backend
  const value =
    (typeof raw === "object" && raw && "date" in (raw as any)
      ? (raw as any).date
      : raw) ?? null;

  if (!value || typeof value !== "string") return null;

  if (/^\d{2}\.\d{2}\.\d{4}$/.test(value)) {
    return value; // already formatted for display
  }

  const d = new Date(value);
  if (isNaN(d.getTime())) return null;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const da = String(d.getDate()).padStart(2, "0");
  return `${da}.${m}.${y}`;
};

const truncateTitle = (title: string, maxChars = 100) => {
  if (title.length <= maxChars) return title;
  const substr = title.slice(0, maxChars);
  const lastSpace = substr.lastIndexOf(" ");
  return substr.slice(0, lastSpace > 0 ? lastSpace : maxChars) + "…";
};

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();

    const { styles, contrast } = useContrast();

  // 1) Fetch the single article by slug
  const {
    data: article,
    isLoading: articleLoading,
    error: articleError,
  } = useApi<any, Article | null>(
    ["article", slug],
    slug ? `${import.meta.env.VITE_API_URL}/frontend-articles/${encodeURIComponent(slug)}` : "",
    {
      enabled: Boolean(slug),
      select: (json): Article | null => {
        if (!json) return null;
        // backend returns a single resource object (detail)
        const a: any = (json as any).data ?? json;

        // Prefer provided cover URL; else turn image id into URL via helper
        const imagesArr: string[] = Array.isArray(a.images) ? a.images : [];
        const primaryRaw: string | null =
          a.coverImageUrl ??
          (a.image ? a.image : imagesArr.length ? imagesArr[0] : null);

        return {
          slug: a.slug ?? "",
          title: a.title ?? "",
          content: a.content ?? "",
          excerpt: a.excerpt ?? "",
          published_from: parseDisplayDate(
            a.published_from ?? a.publishedAt ?? null
          ),
          image: a.image ?? null,
          coverImageUrl: primaryRaw ? getArticleImageUrl(primaryRaw) : null,
          categories: Array.isArray(a.categories) ? a.categories : [],
          category_ids: Array.isArray(a.category_ids) ? a.category_ids : [],
        };
      },
      staleTime: 60_000,
    }
  );

  // 2) Fetch list and derive "related" by category_ids (latest first, max 5)
  const { data: related = [] } = useApi<{ data?: any[] }, RelatedArticle[]>(
    ["articles", "related", slug ?? ""],
    `/frontend-articles?fields=slug,title,image,images,image_url,categories,category_ids,published_from`,
    {
      enabled: Boolean(article?.category_ids?.length),
      select: (json): RelatedArticle[] => {
        const list: any[] = Array.isArray(json?.data) ? json!.data! : [];
        const catIds = new Set(article?.category_ids ?? []);
        const parseSortKey = (raw: any): number => {
          const display = parseDisplayDate(raw);
          if (!display) return 0;
          const [da, mo, y] = display.split(".");
          const d = new Date(`${y}-${mo}-${da}`);
          return isNaN(d.getTime()) ? 0 : d.getTime();
        };

        return list
          .filter((it) => it.slug !== article?.slug)
          .filter((it) =>
            (it.category_ids ?? []).some((cid: number) => catIds.has(cid))
          )
          .filter((it) => !!(it.published_from ?? it.publishedAt))
          .sort(
            (a, b) =>
              parseSortKey(b.published_from) - parseSortKey(a.published_from)
          )
          .slice(0, 5)
          .map((it) => {
            const imgs: string[] = Array.isArray(it.images)
              ? it.images
              : it.image
              ? [it.image]
              : [];
            const url =
              it.image_url ?? (imgs.length ? getArticleImageUrl(imgs[0]) : null);

            return {
              slug: it.slug ?? "",
              title: it.title ?? "",
              image_url: url,
              published_from: parseDisplayDate(
                it.published_from ?? it.publishedAt
              ), // <-- string | null
              categories: Array.isArray(it.categories) ? it.categories : [],
            };
          });
      },
      staleTime: 60_000,
    }
  );

  // UI states
  if (articleLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: styles.bg,
          color: styles.text,
        }}
      >
        Ielādējas…
      </div>
    );
  }

  if (articleError || !article) {
    return (
      <div
        style={{
          minHeight: "80vh",
          padding: "2rem",
          backgroundColor: styles.bg,
          color: styles.text,
        }}
      >
        <h1>Kļūda</h1>
        <p>{(articleError as any)?.message || "Raksts nav atrasts."}</p>
        <Link
          to="/par-koledzu/aktualitates"
          style={{
            display: "inline-block",
            marginTop: "1rem",
            textDecoration: "none",
            color: styles.highlight,
          }}
        >
          ← Atpakaļ uz aktualitātēm
        </Link>
      </div>
    );
  }

  const uniqueCategories: Category[] = useMemo(
    () =>
      Array.from(
        new Map(article.categories.map((cat) => [cat.id, cat])).values()
      ),
    [article.categories]
  );

  return (
    <>
      <div
        style={{
          position: "sticky",
          top: "80px", // adjust to your header height
          left: 0,
          right: 0,
          zIndex: 10,
          backgroundColor: styles.element,
        }}
      >
        <div
          className="px-16 max-w-[1100px] mx-auto py-3 text-left font-bold uppercase text-md"
          style={{ backgroundColor: styles.element, color: styles.buttonText }}
        >
          Aktualitātes
        </div>
      </div>

      <section style={{ backgroundColor: styles.bg, color: styles.text }}>
        <div className="px-6 py-8 max-w-[1100px] mx-auto">
          <h1 className="text-3xl font-bold mb-6">{article.title}</h1>

          <div className="flex flex-col md:flex-row gap-12">
            {/* Main content */}
            <main className="flex-[2] pr-6">
              {article.coverImageUrl && (
                <div className="overflow-hidden rounded-lg mb-6 shadow-lg">
                  <img
                    src={article.coverImageUrl}
                    alt={article.title}
                    className="w-full object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>
              )}

              {(uniqueCategories.length > 0 || article.published_from) && (
                <div className="flex justify-end mb-8">
                  <div className="flex items-center space-x-2 text-sm">
                    {uniqueCategories[0] && (
                      <p className="font-medium" style={{ color: styles.highlight }}>
                        {uniqueCategories[0].name}
                      </p>
                    )}
                    {article.published_from && (
                      <>
                        <CalendarDays className="w-4 h-4" />
                        <span>{article.published_from}</span>
                      </>
                    )}
                  </div>
                </div>
              )}

              <article
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* related for mobile below content */}
              <aside className="block md:hidden mt-12 border-t pt-6">
                <div
                  className="inline-block px-3 py-1 mb-4 rounded"
                  style={{
                    backgroundColor: styles.text,
                    color: styles.bg,
                  }}
                >
                  <h2 className="text-base font-semibold">Saistītie raksti</h2>
                </div>
                {related.length > 0 ? (
                  <ul className="space-y-4">
                    {related.map((r) => (
                      <li key={r.slug} className="flex items-start space-x-3">
                        {r.image_url ? (
                          <img
                            src={r.image_url}
                            alt={r.title}
                            className="w-16 h-16 object-cover rounded shadow-sm"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <div className="w-16 h-16 bg-gray-200 rounded" />
                        )}
                        <div>
                          <Link
                            to={`/par-koledzu/aktualitates/${r.slug}`}
                            className="font-medium"
                            style={{ color: styles.text }}
                          >
                            {truncateTitle(r.title)}
                          </Link>
                          {r.published_from && (
                            <div
                              className="flex items-center space-x-2 text-sm"
                              style={{ color: styles.text }}
                            >
                              {r.categories.length > 0 && (
                                <span className="font-medium">
                                  {r.categories[0].name}
                                </span>
                              )}
                              <span>{r.published_from}</span>
                            </div>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: styles.text }}>Nav saistītu rakstu.</p>
                )}
              </aside>
            </main>

            {/* related for desktop on right */}
            <aside
              className="hidden md:block flex-[1] pl-6"
              style={{
                borderLeft: `1px solid ${
                  contrast === "default" ? "#e5e7eb" : styles.bg2
                }`,
              }}
            >
              <div
                className="inline-block px-3 py-1 mb-4 rounded"
                style={{
                  backgroundColor: styles.highlight,
                  color: styles.bg,
                }}
              >
                <h2 className="text-base font-semibold">Saistītie raksti</h2>
              </div>
              {related.length > 0 ? (
                <ul className="space-y-4 mb-16">
                  {related.map((r) => (
                    <li key={r.slug} className="flex items-start space-x-3">
                      {r.image_url ? (
                        <img
                          src={r.image_url}
                          alt={r.title}
                          className="w-16 h-16 object-cover rounded shadow-sm"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-200 rounded" />
                      )}
                      <div>
                        <Link
                          to={`/par-koledzu/aktualitates/${r.slug}`}
                          className="font-medium"
                          style={{ color: styles.text }}
                        >
                          {truncateTitle(r.title)}
                        </Link>
                        {r.published_from && (
                          <div
                            className="flex items-center space-x-2 text-sm"
                            style={{ color: styles.text }}
                          >
                            {r.categories.length > 0 && (
                              <span className="font-medium">
                                {r.categories[0].name}
                              </span>
                            )}
                            <span>{r.published_from}</span>
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: styles.text }}>Nav saistītu rakstu.</p>
              )}

              <div
                className="inline-block px-3 py-1 mb-4 rounded"
                style={{
                  backgroundColor: styles.highlight,
                  color: styles.bg,
                }}
              >
                <h2 className="text-base font-semibold">Facebook jaunumi</h2>
              </div>
              <FacebookFeed />
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
