import { useMemo } from "react";

import { useContrast } from "../../hooks/useContrast";
import { getArticleImageUrl } from "../../utils/getArticleImageUrl";
import ArticleCard from "./ArticleCard";
import { useFrontendArticles } from "../../queries/frontendArticles";
import type { Article as ApiArticle } from "../../api/frontendArticles";
import { hasGallery, hasVideo } from "../../utils/articleMedia";

type Category = { id: number; name: string };

function dateKey(s?: string | null): string | null {
  if (!s) return null;
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return null;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const d2 = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${d2}`;
}

const LV_FMT = new Intl.DateTimeFormat("lv-LV", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

function toDisplayDateLV(iso?: string | null): string | null {
  const dk = dateKey(iso);
  if (!dk) return null;
  return LV_FMT.format(new Date(dk));
}

export default function Aktualitates({
  filterDate,
  variant = "standalone",
  minCardWidth = 240,
  limit,
}: {
  filterDate?: string;
  variant?: "standalone" | "embedded" | "hscroll";
  minCardWidth?: number;
  limit?: number;
}) {
  const { styles } = useContrast();

  const computedLimit = typeof limit === "number" ? limit : filterDate ? 200 : 3;

  const listParams = filterDate
    ? { from: filterDate, to: filterDate, limit: computedLimit }
    : { highlighted: 0 as 0 | 1, limit: computedLimit };

  const { data, isLoading } = useFrontendArticles(listParams);

  const items = useMemo(() => {
    const arr = Array.isArray(data) ? (data as ApiArticle[]) : [];
    if (!filterDate) return arr;
    const key = filterDate;
    return arr.filter((a) => dateKey(a.published_from) === key);
  }, [data, filterDate]);

  const content = (
    <>
      {variant === "standalone" && (
        <h2 className="text-center font-bold text-[30px] mb-7">
          AKTUALITĀTES{filterDate ? ` – ${LV_FMT.format(new Date(filterDate))}` : ""}
        </h2>
      )}

      {isLoading ? (
        <p className="text-center">Ielādējas…</p>
      ) : items.length === 0 ? (
        <p className="text-center"></p>
      ) : variant === "hscroll" ? (
        // Horizontālais slideris ar snap
        <div className="relative">
          <div
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide px-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {items.map((a) => (
              <div
                key={a.slug}
                className="flex-none snap-center"
                style={{ width: minCardWidth, minWidth: minCardWidth }}
              >
                <ArticleCard
                  slug={a.slug}
                  title={a.title}
                  image={getArticleImageUrl(a.image, 800)}
                  category={(a.categories?.[0] as Category | undefined)?.name}
                  dateDisp={toDisplayDateLV(a.published_from)}
                  hasGallery={hasGallery((a as any).images)}
                  hasVideo={hasVideo((a as any).video ?? (a as any).videos)}
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${minCardWidth}px, 1fr))` }}
        >
          {items.map((a) => (
            <ArticleCard
              key={a.slug}
              slug={a.slug}
              title={a.title}
              image={getArticleImageUrl(a.image, 800)}
              category={(a.categories?.[0] as Category | undefined)?.name}
              dateDisp={toDisplayDateLV(a.published_from)}
              hasGallery={hasGallery((a as any).images)}
              hasVideo={hasVideo((a as any).video ?? (a as any).videos)}
            />
          ))}
        </div>
      )}
    </>
  );

  if (variant === "embedded" || variant === "hscroll") {
    return <div>{content}</div>;
  }

  return (
    <section style={{ background: styles.bg, color: styles.text, padding: "4rem 1rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>{content}</div>
    </section>
  );
}
