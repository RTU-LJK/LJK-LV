// src/components/Aktualitates.tsx
import { useEffect, useState, useMemo, useRef } from "react";
import { CalendarDays } from "lucide-react";
import Kalendars from "../components/elements/Kalendars";
import LjkButton from "../components/elements/LjkButton";
import { getArticleImageUrl } from "../utils/getArticleImageUrl";
import { CONTRAST_THEME } from "../theme/contrastTheme";

interface Article {
  image: string | null;
  title: string;
  slug: string;
  published_from_raw: string;
  published_from: string | null;
  highlighted: number;
}

export default function Aktualitates() {
  const [allArticles, setAllArticles]   = useState<Article[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [contrast, setContrast]         = useState(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  const API_URL = import.meta.env.VITE_API_URL;

  // Listen for contrast changes
  useEffect(() => {
    const obs = new MutationObserver(() => {
      setContrast(
        document.documentElement.getAttribute("data-contrast") || "default"
      );
    });
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => obs.disconnect();
  }, []);

  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  // Fetch articles
  useEffect(() => {
    fetch(`${API_URL}/frontend-articles`)
      .then(res => res.json())
      .then(json => {
        const data = (json.data as any[]) || [];
        const parsed: Article[] = data
          .map(item => {
            const raw = item.published_from?.date ?? item.published_from ?? item.publishedAt;
            let dateObj = /^\d{2}\.\d{2}\.\d{4}$/.test(raw)
              ? new Date(raw.split('.').reverse().join('-'))
              : new Date(raw);
            if (isNaN(dateObj.getTime())) return null;

            const y  = dateObj.getFullYear();
            const mo = String(dateObj.getMonth() + 1).padStart(2, '0');
            const da = String(dateObj.getDate()).padStart(2, '0');
            const iso = `${y}-${mo}-${da}`;
            const disp = `${da}.${mo}.${y}`;

            const imgs = Array.isArray(item.images)
              ? item.images
              : item.image
                ? [item.image]
                : [];

            return {
              image: imgs.length ? getArticleImageUrl(imgs[0]) : null,
              title: item.title || "",
              slug:  item.slug  || "",
              published_from_raw: iso,
              published_from:      disp,
              highlighted: item.highlighted === 1 ? 1 : 0,
            } as Article;
          })
          .filter((a): a is Article => a !== null);

        parsed.sort(
          (a, b) =>
            new Date(b.published_from_raw).getTime() -
            new Date(a.published_from_raw).getTime()
        );
        setAllArticles(parsed);
      })
      .catch(console.error);
  }, [API_URL]);

  // Filter & group
  const nonHighlighted  = allArticles.filter(a => a.highlighted === 0);
  const datesWithPosts  = useMemo(
    () => Array.from(new Set(nonHighlighted.map(a => a.published_from_raw))),
    [nonHighlighted]
  );
  const visibleArticles = selectedDate
    ? nonHighlighted.filter(a => a.published_from_raw === selectedDate)
    : nonHighlighted.slice(0, 3);

  // ─── Mobile carousel state ─────────────────────────────────────────
  const sliderRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const hasInitialized = useRef(false);
    useEffect(() => {
    if (
      !hasInitialized.current &&                
      sliderRef.current &&                      
      visibleArticles.length > 0                
    ) {
      const defaultIdx = Math.floor(visibleArticles.length / 2);
      scrollToIndex(defaultIdx);
      setCurrentIndex(defaultIdx);
      hasInitialized.current = true;            
    }
  }, [visibleArticles]);

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, offsetWidth, children } = sliderRef.current;
    const center = scrollLeft + offsetWidth / 2;
    const idx = Array.from(children).findIndex((child: any) => {
      const el = child as HTMLElement;
      return center >= el.offsetLeft && center < el.offsetLeft + el.clientWidth;
    });
    if (idx >= 0) setCurrentIndex(idx);
  };

  const scrollToIndex = (idx: number) => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const el = container.children[idx] as HTMLElement;
    container.scrollTo({
      left: el.offsetLeft - (container.offsetWidth - el.clientWidth) / 2,
      behavior: "smooth",
    });
  };

  return (
    <section
      style={{ backgroundColor: styles.bg, color: styles.text, padding: "6rem 0" }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 40,
        }}
      >
        AKTUALITĀTES
      </h2>

      {/* ─── MOBILE: Calendar → Carousel → Dots ─── */}
      <div className="lg:hidden">
        <div className="px-4 mb-20">
          <Kalendars
            aktualitates={datesWithPosts}
            onDateSelect={setSelectedDate}
            contrastStyles={styles}
          />
        </div>

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-smooth space-x-4 px-4 pb-4"
        >
          {visibleArticles.map((item, i) => (
            <a
              key={i}
              href={`/aktualitates/${item.slug}`}
              className="snap-center shrink-0 w-[90%] bg-white rounded-lg drop-shadow-lg overflow-hidden"
              style={{
                backgroundColor: styles.bg,
                color: styles.text,
                border: `1px solid ${styles.buttonBorder}`,
                borderRadius: 8,
              }}
            
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-40 object-cover"
                />
              ) : (
                <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-sm">
                  Attēls nav pievienots
                </div>
              )}
              <div className="p-4 flex flex-col h-full">
                <h3 className="text-base font-semibold mb-2">{item.title}</h3>
                {item.published_from && (
                  <div className="flex items-center text-sm mb-4">
                    <CalendarDays size={16} className="mr-2" />
                    {item.published_from}
                  </div>
                )}
                 <div
                  className="absolute bottom-0 right-0 m-2 px-3 py-1 text-right"
                  style={{
                    backgroundColor: contrast === "default" ? "#F8F9FA" : styles.linkBg,
                  }}
                >
                  <span
                    className="text-xs font-semibold"
                    style={{ color: styles.text }}
                  >
                    Lasīt vairāk &gt;
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="flex justify-center space-x-2 py-2">
  {visibleArticles.map((_, idx) => (
    <button
      key={idx}
      onClick={() => scrollToIndex(idx)}
      className={`
        w-2 h-2 rounded-full transition-all
        ${currentIndex === idx ? "scale-110" : ""}
      `}
      style={{
        backgroundColor:
          currentIndex === idx
            ? styles.text
            : styles.bg2 
      }}
    />
  ))}
  </div>
</div>


      {/* ─── DESKTOP: Original 4-column grid ─── */}
      <div className="hidden lg:grid lg:grid-cols-4 gap-10 px-4 mx-auto max-w-screen-xl">
        {/* Articles (3 cols) */}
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
                <h3 style={{ fontSize: 16, fontWeight: 600 }}>
                  {item.title}
                </h3>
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
                  backgroundColor: styles.bg2,
                    
                  padding: "0.95rem 1rem",
                  textAlign: "right",
                }}
              >
                <span
                  style={{ fontSize: 12, fontWeight: 600, color: styles.text }}
                >
                  Lasīt vairāk &gt;
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Calendar (4th col) */}
        <div>
          <Kalendars
            aktualitates={datesWithPosts}
            onDateSelect={setSelectedDate}
            contrastStyles={styles}
          />
        </div>
      </div>

      {/* ─── Footer Buttons ─── */}
      <div className="max-w-screen-xl mx-auto pt-24 px-4 grid sm:grid-cols-3 gap-8">
        <LjkButton
          label="UZŅEMŠANAS NOTEIKUMI"
          href="/uznemsanas-noteikumi"
          size="lg"
        />
        <LjkButton
          label="UZŅEMŠANAS ANKETA"
          href="/uznemsanas-anketa"
          size="lg"
        />
        <LjkButton label="SAZINIES AR MUMS" href="/sazinies-ar-mums" size="lg" />
      </div>
    </section>
  );
}
