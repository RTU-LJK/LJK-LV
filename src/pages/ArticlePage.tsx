// src/pages/ArticlePage.tsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import { CONTRAST_THEME } from "../theme/contrastTheme";
import { getArticleImageUrl } from "../utils/getArticleImageUrl";
import { FacebookFeed } from "../components/FacebookFeed";

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface RelatedArticle {
  slug: string;
  title: string;
  image_url?: string | null;
  published_from?: string;
  categories: Category[];
}

interface Article {
  slug: string;
  title: string;
  content: string;
  excerpt?: string;
  published_from?: string;
  image?: string;
  coverImageUrl?: string | null;
  categories: Category[];
  category_ids?: number[];
}

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [related, setRelated] = useState<RelatedArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const API_URL = import.meta.env.VITE_API_URL;

  // contrast theme hookup
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setContrast(
        document.documentElement.getAttribute("data-contrast") || "default"
      )
    );
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => obs.disconnect();
  }, []);
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  // helper to parse "DD.MM.YYYY" dates
  const parseDate = (d: string) => {
    const [day, month, year] = d.split(".");
    return new Date(`${year}-${month}-${day}`);
  };

  // truncate title to maxChars, adding "…" at last word boundary
  const truncateTitle = (title: string, maxChars = 100) => {
    if (title.length <= maxChars) return title;
    const substr = title.slice(0, maxChars);
    const lastSpace = substr.lastIndexOf(" ");
    return substr.slice(0, lastSpace > 0 ? lastSpace : maxChars) + "…";
  };

  // fetch the main article
  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetch(`${API_URL}/frontend-articles`)
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      })
      .then((json: any) => {
        const found = (json.data as any[]).find((a) => a.slug === slug);
        if (!found) {
          setError("Raksts nav atrasts.");
          setArticle(null);
          return;
        }
        setArticle({
          slug:           found.slug,
          title:          found.title,
          content:        found.content,
          excerpt:        found.excerpt,
          published_from: found.published_from,
          image:          found.image,
          coverImageUrl:  found.coverImageUrl ?? (found.image ? getArticleImageUrl(found.image) : null),
          categories:     found.categories ?? [],
          category_ids:   found.category_ids ?? [],
        });
        setError(null);
      })
      .catch((e) => {
        console.error(e);
        setError("Rakstu neizdevās ielādēt.");
        setArticle(null);
      })
      .finally(() => setLoading(false));
  }, [slug, API_URL]);

  // fetch related articles by category_ids (latest first, max 5)
  useEffect(() => {
    if (!article?.category_ids?.length) return;
    fetch(`${API_URL}/frontend-articles`)
      .then((res) => {
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      })
      .then((json: any) => {
        const all = json.data as any[];
        const items = all
          .filter((it) => it.slug !== article.slug)
          .filter((it) =>
            (it.category_ids ?? []).some((cid: number) =>
              article.category_ids!.includes(cid)
            )
          )
          .filter((it) => !!it.published_from)
          .sort((a, b) => {
            const da = parseDate(a.published_from!);
            const db = parseDate(b.published_from!);
            return db.getTime() - da.getTime();
          })
          .slice(0, 5)
          .map((it) => ({
            slug:           it.slug,
            title:          it.title,
            image_url:      it.image_url ?? (it.image ? getArticleImageUrl(it.image) : null),
            published_from: it.published_from,
            categories:     it.categories ?? [],
          }));
        setRelated(items);
      })
      .catch(console.error);
  }, [article, API_URL]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "60vh",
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

  if (error || !article) {
    return (
      <div
        style={{
          minHeight: "60vh",
          padding: "2rem",
          backgroundColor: styles.bg,
          color: styles.text,
        }}
      >
        <h1>Kļūda</h1>
        <p>{error || "Raksts nav atrasts."}</p>
        <Link
          to="/aktualitates"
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

  // dedupe categories so they never render twice
  const uniqueCategories = Array.from(
    new Map(article.categories.map(cat => [cat.id, cat])).values()
  );

  return (
    <>
      {/* sticky top bar */}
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
          className="px-6 max-w-[1100px] mx-auto py-2 text-left font-bold uppercase text-sm"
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
                  />
                </div>
              )}

              {/* Single Category + Date inline, aligned right */}
              {(uniqueCategories.length > 0 || article.published_from) && (
                <div className="flex justify-end mb-8">
                  <div className="flex items-center space-x-2 text-sm">
                    {uniqueCategories[0] && (
                      <Link
                        to={`/aktualitates/kategorija/${uniqueCategories[0].slug}`}
                        className="font-medium underline"
                        style={{ color: styles.highlight }}
                      >
                        {uniqueCategories[0].name}
                      </Link>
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
                          />
                        ) : (
                          <div className="w-16 h-16 bg-gray-200 rounded" />
                        )}
                        <div>
                          <Link
                            to={`/aktualitates/${r.slug}`}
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
                    }`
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
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-200 rounded" />
                      )}
                      <div>
                        <Link
                          to={`/aktualitates/${r.slug}`}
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
