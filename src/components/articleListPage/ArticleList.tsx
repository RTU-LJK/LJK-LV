import { Link } from "react-router-dom"
import { Camera, Video } from "lucide-react"
import { getArticleImageUrl } from "../../utils/getArticleImageUrl"
import { hasGallery, hasVideo } from "../../utils/articleMedia"
import type { Article } from "../../hooks/useArticlesByPageId"

// If you have a contrast hook, import & use it. Otherwise, fallback styles below.
// import { useContrast } from "../hooks/useContrast"

interface ArticlesListProps {
  articles: Article[]
  catDict: Record<string, string>
  routePrefix: string
  title?: string
}

type CategoryObj = { id?: number; name?: string; slug: string }

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === "string")
}
function isCategoryObjArray(v: unknown): v is CategoryObj[] {
  return Array.isArray(v) && v.every((x) => x && typeof (x as any).slug === "string")
}

function normalizeCategories(
  raw: Article["categories"]
): CategoryObj[] {
  if (!raw) return []

  // Array cases
  if (isStringArray(raw)) {
    return raw.map((slug) => ({ slug, name: slug }))
  }
  if (isCategoryObjArray(raw)) {
    return raw
  }

  // String case (could be slug or JSON-encoded array)
  if (typeof raw === "string") {
    const s = raw.trim()
    if (!s) return []
    try {
      const parsed = JSON.parse(s)
      if (isStringArray(parsed)) return parsed.map((slug) => ({ slug, name: slug }))
      if (isCategoryObjArray(parsed)) return parsed
    } catch {
      /* treat as a single slug */
    }
    return [{ slug: s, name: s }]
  }

  return []
}

export function ArticlesList({ articles, catDict, routePrefix, title = "Aktualitātes" }: ArticlesListProps) {
  // const { styles } = useContrast()
  const styles = {
    bg: "transparent",
    bg2: "#F2F2F2",
    text: "#111111",
    info: "#666666",
  }

  return (
    <div className="mx-auto p-4" style={{ maxWidth: 1200, backgroundColor: styles.bg, color: styles.text }}>
      <h1 className="text-2xl font-bold mb-10 mt-4">{title}</h1>

      <ul className="space-y-5">
        {articles.map((article) => {
          const imgUrl = article.coverImageUrl ?? (article.image ? getArticleImageUrl(article.image) : undefined)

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
            ? new Intl.DateTimeFormat("lv-LV", {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "Europe/Riga",
              }).format(new Date(article.published_from))
            : article.date

          const gallery = hasGallery(article.images)
          const video = hasVideo(article.video ?? (article as any).videos)

          return (
            <li key={article.slug} className="pb-5 border-b" style={{ borderColor: "#00000022" }}>
              <div className="grid gap-4 items-start" style={{ gridTemplateColumns: "128px 1fr" }}>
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
                    <div className="w-[128px] h-[96px] rounded" style={{ backgroundColor: styles.bg2 }} />
                  )}

                  {(gallery || video) && (
                    <div className="absolute top-1 right-1 flex items-center gap-1">
                      {gallery && (
                        <div
                          className="rounded-full p-1 shadow"
                          style={{ background: "#1B6250", color: "#fff", border: "1px solid #FFFFFF20" }}
                          title="Papildu attēlu galerija"
                          aria-label="Papildu attēlu galerija"
                        >
                          <Camera size={14} />
                        </div>
                      )}
                      {video && (
                        <div
                          className="rounded-full p-1 shadow"
                          style={{ background: "#1B6250", color: "#fff", border: "1px solid #FFFFFF20" }}
                          title="Video"
                          aria-label="Video"
                        >
                          <Video size={14} />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <Link
                    to={`${routePrefix}/${article.slug}`}
                    className="font-semibold hover:underline"
                    style={{ fontSize: 18, lineHeight: 1.35 }}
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
                        <span key={cat.slug} className="inline-block text-xs px-2 py-1 rounded" style={{ backgroundColor: styles.bg2, color: styles.info }}>
                          {cat.name}
                        </span>
                      ))}
                    </div>
                  )}

                  {article.summary && (
                    <div className="text-sm mt-2">{article.summary}</div>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
