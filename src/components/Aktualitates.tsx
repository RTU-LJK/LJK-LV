import { useEffect, useState, useMemo } from "react";
import { CalendarDays } from "lucide-react";
import Kalendars from "../components/elements/Kalendars";
import LjkButton from "../components/elements/LjkButton";
import { getArticleImageUrl } from "../utils/getArticleImageUrl";
import { CONTRAST_THEME } from "../theme/contrastTheme";

interface Article {
  image: string | null;
  title: string;
  slug: string;
  published_from_raw: string;   // "YYYY-MM-DD"
  published_from: string | null; // "DD.MM.YYYY"
  highlighted: number;
}

export default function Aktualitates() {
  const [allArticles, setAllArticles]   = useState<Article[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [contrast, setContrast]         = useState(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  const API_URL = import.meta.env.VITE_API_URL;

  // Reaģē uz kontrasta maiņu
  useEffect(() => {
    const obs = new MutationObserver(() => {
      setContrast(
        document.documentElement.getAttribute("data-contrast") || "default"
      );
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-contrast"] });
    return () => obs.disconnect();
  }, []);

  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  // Iegūst un normalizē rakstus
  useEffect(() => {
    fetch(`${API_URL}/frontend-articles`)
      .then(res => res.json())
      .then(json => {
        const data = (json.data as any[]) || [];
        const parsed: Article[] = data
          .map(item => {
            const rawValue =
              item.published_from?.date ?? item.published_from ?? item.publishedAt;
            let dateObj: Date;

            // Manuāla parsēšana latviešu "DD.MM.YYYY" formātam
            if (/^\d{2}\.\d{2}\.\d{4}$/.test(rawValue)) {
              const [day, month, year] = rawValue.split('.').map(Number);
              dateObj = new Date(year, month - 1, day);
            } else {
              dateObj = new Date(rawValue);
            }
            if (isNaN(dateObj.getTime())) return null;

            const y = dateObj.getFullYear();
            const mo = (dateObj.getMonth() + 1).toString().padStart(2, '0');
            const da = dateObj.getDate().toString().padStart(2, '0');
            const isoDate = `${y}-${mo}-${da}`;
            const display = `${da}.${mo}.${y}`;
            const imagesArr = Array.isArray(item.images)
              ? item.images
              : item.image
              ? [item.image]
              : [];
            return {
              image: imagesArr.length ? getArticleImageUrl(imagesArr[0]) : null,
              title: item.title || "",
              slug: item.slug || "",
              published_from_raw: isoDate,
              published_from: display,
              highlighted: item.highlighted === 1 ? 1 : 0,
            } as Article;
          })
          .filter((a): a is Article => a !== null);

        // Kārto pēc jaunuma (vispirms jaunākie)
        parsed.sort(
          (a, b) =>
            new Date(b.published_from_raw).getTime() -
            new Date(a.published_from_raw).getTime()
        );

        setAllArticles(parsed);
      })
      .catch(console.error);
  }, [API_URL]);

  // Filtrē tikai non-highlighted rakstus
  const nonHighlighted = allArticles.filter(a => a.highlighted === 0);
  // sortedNonHl ir jau sakārtots pēc jaunuma
  const sortedNonHl = nonHighlighted;

  // Unikālie datumi kalendāram – tikai no non-highlighted rakstiem
  const datesWithPosts = useMemo(
    () => Array.from(new Set(nonHighlighted.map(a => a.published_from_raw))),
    [nonHighlighted]
  );

  // Filtrē rakstus pēc atlasītā datuma vai rāda latest 3, ja nekas nav atlasīts
  const visibleArticles = selectedDate
    ? sortedNonHl.filter(a => a.published_from_raw === selectedDate)
    : sortedNonHl.slice(0, 3);

  return (
    <section style={{ backgroundColor: styles.bg, color: styles.text, padding: "6rem 0" }}>
      <h2 style={{ textAlign: "center", fontSize: 30, fontWeight: "bold", marginBottom: 40 }}>
        AKTUALITĀTES
      </h2>

      <div className="max-w-screen-xl mx-auto grid lg:grid-cols-4 gap-10 px-4">
        {/* Raksti */}
        <div className="col-span-3 flex flex-wrap gap-6">
          {visibleArticles.map((item, i) => (
            <a
              key={i}
              href={`/aktualitates/${item.slug}`}
              className="drop-shadow-lg hover:scale-95 transition-transform"
              style={{
                width: 260,
                backgroundColor: styles.bg,
                color: styles.text,
                border: `1px solid ${styles.buttonBorder}`,
                borderRadius: 8,
                overflow: "hidden",
                textDecoration: "none",
              }}
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: "100%", height: 160, objectFit: "cover" }}
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: 160,
                    backgroundColor: styles.linkBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    textAlign: "center",
                  }}
                >
                  Attēls nav pievienots
                </div>
              )}
              <div style={{ padding: "1rem" }}>
                <h3 style={{ fontSize: 16, fontWeight: 600 }}>{item.title}</h3>
              </div>
              {item.published_from && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "0 1rem",
                    fontSize: 14,
                  }}
                >
                  <CalendarDays size={16} style={{ color: styles.text }} />
                  <span>{item.published_from}</span>
                </div>
              )}
              <div
                style={{
                  marginTop: "auto",
                  backgroundColor: contrast === "default" ? "#F8F9FA" : styles.linkBg,
                  padding: "0.95rem 1rem",
                  textAlign: "right",
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 600, color: styles.text }}>
                  Lasīt vairāk &gt;
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Kalendārs */}
        <div>
          <Kalendars
            aktualitates={datesWithPosts}
            onDateSelect={setSelectedDate}
            contrastStyles={styles}
          />
        </div>
      </div>

      {/* Footer pogas */}
      <div className="max-w-screen-xl mx-auto pt-24 px-4 grid sm:grid-cols-3 gap-8">
        <LjkButton label="UZŅEMŠANAS NOTEIKUMI" href="/uznemsanas-noteikumi" size="lg" />
        <LjkButton label="UZŅEMŠANAS ANKETA" href="/uznemsanas-anketa" size="lg" />
        <LjkButton label="SAZINIES AR MUMS" href="/sazinies-ar-mums" size="lg" />
      </div>
    </section>
  );
}
