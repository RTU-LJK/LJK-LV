import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays } from "lucide-react";
import Kalendars from "../components/elements/Kalendars";
import LjkButton from "../components/elements/LjkButton";
import { getArticleImageUrl } from "../utils/getArticleImageUrl";
import { useApi } from "../hooks/useApi";
import { useContrast } from "../hooks/useContrast";
import { Link } from "react-router-dom";

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface Article {
  image: string | null;
  title: string;
  slug: string;
  published_from_raw: string; // ISO yyyy-mm-dd for sorting/filter
  published_from: string | null; // dd.mm.yyyy for display
  highlighted: number; // 0/1
  categoryName: string;
}

// Raw list item from API
type ArticleListItem = {
  title?: string;
  slug?: string;
  images?: string[];
  image?: string;
  highlighted?: number | boolean;
  categories?: Category[];
  published_from?: string | { date?: string } | null;
  publishedAt?: string | null;
};

export default function Aktualitates() {
  // Contrast styles (unchanged)
  const { styles } = useContrast();

  // Fetch + normalize articles via useApi
  const { data: allArticles = [] } = useApi<{ data?: ArticleListItem[] }, Article[]>(
    ['articles', 'list'],
    `/frontend-articles?fields=title,slug,images,image,highlighted,categories,published_from`,
    {
      select: (json): Article[] => {
        const list: ArticleListItem[] = Array.isArray(json?.data) ? json!.data! : [];

        const parseDatePair = (rawInput: any): { iso: string | null; disp: string | null } => {
          const raw =
            (typeof rawInput === 'object' && rawInput && 'date' in rawInput ? (rawInput as any).date : rawInput)
            ?? null;

          if (!raw || typeof raw !== 'string') return { iso: null, disp: null };

          // supports "dd.mm.yyyy" or ISO/Date-parsable strings
          let d: Date;
          if (/^\d{2}\.\d{2}\.\d{4}$/.test(raw)) {
            const [da, mo, y] = raw.split('.');
            d = new Date(`${y}-${mo}-${da}`);
          } else {
            d = new Date(raw);
          }
          if (isNaN(d.getTime())) return { iso: null, disp: null };

          const y = d.getFullYear();
          const mo = String(d.getMonth() + 1).padStart(2, '0');
          const da = String(d.getDate()).padStart(2, '0');
          return { iso: `${y}-${mo}-${da}`, disp: `${da}.${mo}.${y}` };
        };

        return list
          .map((item): Article | null => {
            const { iso, disp } = parseDatePair(item.published_from ?? item.publishedAt ?? null);

            const imgs: string[] = Array.isArray(item.images)
              ? item.images
              : item.image
              ? [item.image]
              : [];
            const image = imgs.length ? getArticleImageUrl(imgs[0]) : null;

            const cats: Category[] = Array.isArray(item.categories) ? item.categories : [];
            const categoryName = cats.length ? (cats[0]?.name ?? '') : '';

            return {
              image,
              title: item.title ?? '',
              slug: item.slug ?? '',
              published_from_raw: iso ?? '1970-01-01',
              published_from: disp,
              highlighted: item.highlighted === 1 || item.highlighted === true ? 1 : 0,
              categoryName,
            };
          })
          .filter((a): a is Article => a !== null)
          .sort(
            (a, b) =>
              new Date(b.published_from_raw).getTime() - new Date(a.published_from_raw).getTime()
          );
      },
      // Feels fine to be a bit fresh; adjust if needed
      staleTime: 60_000,
    }
  );

  // Filter & dates (unchanged semantics)
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const nonHighlighted: Article[] = allArticles.filter(a => a.highlighted === 0);
  const datesWithPosts: string[] = useMemo(
    () => Array.from(new Set(nonHighlighted.map(a => a.published_from_raw))),
    [nonHighlighted]
  );
  const visibleArticles: Article[] = selectedDate
    ? nonHighlighted.filter(a => a.published_from_raw === selectedDate)
    : nonHighlighted.slice(0, 3);

  // ─── Mobile carousel logic (unchanged) ────────────────────────
  const sliderRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const hasInitialized = useRef<boolean>(false);

  useEffect(() => {
    if (!hasInitialized.current && sliderRef.current && visibleArticles.length) {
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
    const idx = Array.from(children).findIndex((child) => {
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
      behavior: 'smooth',
    });
  };

  return (
    <section style={{ backgroundColor: styles.bg, color: styles.text, padding: '6rem 0' }}>
      <h2
        style={{ textAlign: 'center', fontSize: 30, fontWeight: 'bold', marginBottom: 40 }}
      >
        AKTUALITĀTES
      </h2>

      {/* MOBILE */}
      <div className="lg:hidden">
        <div className="px-4 mb-6">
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
            <div key={i} className="snap-center shrink-0 w-[90%]">
              <Link
                to={`/par-koledzu/aktualitates/${encodeURIComponent(item.slug)}`}
                className="rounded-lg drop-shadow-lg overflow-hidden flex flex-col h-full"
                style={{
                  backgroundColor: styles.bg,
                  color: styles.text,
                  border: `1px solid ${styles.buttonBorder}`,
                }}
              >
                {item.image ? (
                  <img src={item.image} alt={item.title} className="w-full h-40 object-cover" />
                ) : (
                  <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-sm">
                    Attēls nav pievienots
                  </div>
                )}

                {item.categoryName && (
                  <div
                    style={{ color: styles.element, fontSize: 12, fontWeight: 600, padding: '0.5rem 1rem' }}
                  >
                    {item.categoryName}
                  </div>
                )}

                <div className="flex flex-col flex-grow p-4">
                  <h3 className="text-base font-semibold mb-2">{item.title}</h3>

                  <div style={{ flexGrow: 1 }} />

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 1rem',
                    }}
                  >
                    {item.published_from && (
                      <div className="flex items-center gap-2 text-sm">
                        <CalendarDays size={16} style={{ color: styles.text }} />
                        <span>{item.published_from}</span>
                      </div>
                    )}

                    <div style={{ backgroundColor: styles.bg2, padding: '1.2rem', textAlign: 'right' }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: styles.text }}>
                        Lasīt vairāk &gt;
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="flex justify-center space-x-2 py-2">
          {visibleArticles.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${currentIndex === idx ? 'scale-110' : ''}`}
              style={{ backgroundColor: currentIndex === idx ? styles.text : styles.bg2 }}
            />
          ))}
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden lg:grid lg:grid-cols-4 gap-10 px-4 mx-auto max-w-screen-xl">
        <div className="col-span-3 flex flex-wrap gap-6">
          {visibleArticles.map((item, i) => (
            <div key={i} style={{ width: 290, display: 'flex', flexDirection: 'column' }}>
              <Link
                to={`/par-koledzu/aktualitates/${item.slug}`}
                className="drop-shadow-lg hover:scale-95 transition-transform flex flex-col"
                style={{
                  height: 460,
                  backgroundColor: styles.bg,
                  color: styles.text,
                  border: `1px solid ${styles.buttonBorder}`,
                  borderRadius: 8,
                  overflow: 'hidden',
                  textDecoration: 'none',
                }}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', height: 170, objectFit: 'cover' }}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: 160,
                      backgroundColor: styles.linkBg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 14,
                      textAlign: 'center',
                    }}
                  >
                    Attēls nav pievienots
                  </div>
                )}

                {item.categoryName && (
                  <div style={{ color: styles.element, fontSize: 13, fontWeight: 600, padding: '0.5rem 1rem' }}>
                    {item.categoryName}
                  </div>
                )}

                <div style={{ padding: '1rem', flexGrow: 1 }}>
                  <h3 style={{ fontSize: 20, fontWeight: 600 }}>{item.title}</h3>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 1rem',
                  }}
                >
                  {item.published_from && (
                    <div className="flex items-center gap-2" style={{ fontSize: 14 }}>
                      <CalendarDays size={16} style={{ color: styles.text }} />
                      <span>{item.published_from}</span>
                    </div>
                  )}
                </div>
                <div style={{ backgroundColor: styles.bg2, padding: '1.2rem 1rem', textAlign: 'right', marginTop: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: styles.text }}>
                    Lasīt vairāk &gt;
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div>
          <Kalendars aktualitates={datesWithPosts} onDateSelect={setSelectedDate} contrastStyles={styles} />
        </div>
      </div>

      {/* footer buttons */}
      <div className="max-w-screen-xl mx-auto pt-24 px-4 grid sm:grid-cols-3 gap-8">
        <LjkButton label="UZŅEMŠANAS NOTEIKUMI" href="/uznemsanas-noteikumi" size="lg" />
        <LjkButton label="UZŅEMŠANAS ANKETA" href="https://registracija.ljk.lv/" size="lg" />
        <LjkButton label="SAZINIES AR MUMS" href="/kontakti" size="lg" />
      </div>
    </section>
  );
}
