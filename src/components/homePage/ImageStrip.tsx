// src/components/home/ImageStrip.tsx
import { useEffect, useState, useRef, useLayoutEffect, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useContrast } from "../../hooks/useContrast";
import { getArticleImageUrl } from "../../utils/getArticleImageUrl";
import { useFrontendArticles } from "../../queries/frontendArticles";

interface Slide {
  title: string;
  slug: string;
  image: string; // fully resolved URL
}

interface Props {
  /** Optional. If omitted, the component will fetch highlighted articles itself. */
  items?: Slide[];
  /** Image size for getArticleImageUrl framed endpoint (default 1200 to match working pages) */
  imageSize?: number;
  /** Max slides when fetching (optional) */
  limit?: number;
}

/** Make a semi–transparent version of a color */
function withAlpha(color: string, alphaHex: string = "80", alphaFloat = 0.5): string {
  if (!color) return color;
  const hex6 = /^#([0-9a-f]{6})$/i;
  const hex3 = /^#([0-9a-f]{3})$/i;
  const rgb = /^rgb\(\s*([0-9.\s%,]+)\s*\)$/i;
  const rgba = /^rgba\(/i;

  if (hex6.test(color)) return `${color}${alphaHex}`;
  if (hex3.test(color)) {
    const [, h] = color.match(hex3)!;
    const rr = h[0] + h[0];
    const gg = h[1] + h[1];
    const bb = h[2] + h[2];
    return `#${rr}${gg}${bb}${alphaHex}`;
  }
  if (rgb.test(color)) {
    const inside = color.match(rgb)![1];
    return `rgba(${inside}, ${alphaFloat})`;
  }
  if (rgba.test(color)) return color;
  return color;
}

// Client-side publish guard (keeps strip clean even if backend lags)
function isPublished(a: any): boolean {
  const v = a?.published_from;
  if (!v) return false;
  const t = Date.parse(v);
  return Number.isFinite(t) && t <= Date.now();
}

export default function ImageStrip({ items, imageSize = 1200, limit }: Props) {
  const [index, setIndex] = useState<number>(0);
  const { styles } = useContrast();

  const [isMobile, setIsMobile] = useState<boolean>(
    () => typeof window !== "undefined" && window.innerWidth <= 898
  );
  const [containerHeight, setContainerHeight] = useState<string>("80vh");

  const timerRef = useRef<number | null>(null);
  const [, setLoaded] = useState<boolean>(false);

  // If items are provided, skip fetching (enabled: false)
  const shouldFetch = !items || items.length === 0;

  // 🔁 Always refetch highlighted list on mount/focus; no stale cache
  const { data: queryData } = useFrontendArticles(
    { highlighted: 1, limit },
    {
      enabled: shouldFetch,
      staleTime: 0,
      refetchOnMount: "always",
      refetchOnWindowFocus: true,
    }
  );

  // Slides source: prefer props; otherwise map from API, filtering out unpublished
  const slides: Slide[] = useMemo(() => {
    if (items && items.length) return items;

    const source = Array.isArray(queryData) ? queryData : [];
    const mapped = source
      .filter(isPublished) 
      .map((a) => {
        const url = getArticleImageUrl(a.image, imageSize);
        return url ? { title: a.title, slug: a.slug, image: url } as Slide : null;
      })
      .filter((s): s is Slide => !!s);

    return mapped;
  }, [items, queryData, imageSize]);

  // Reset index when the slide set changes
  useEffect(() => {
    setIndex(0);
  }, [slides.length]);

  // Auto-rotate timer
  const resetTimer = () => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    if (slides.length > 1) {
      timerRef.current = window.setInterval(() => {
        setIndex((i) => (i + 1) % slides.length);
      }, 10000);
    }
  };

  useEffect(() => {
    if (slides.length <= 1) return;
    resetTimer();
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [slides.length]);

  // Detect window width changes for mobile/desktop
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 898);
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useLayoutEffect(() => {
    const updateHeight = () => {
      const headerEl = document.querySelector("header");
      const headerHeight = headerEl instanceof HTMLElement ? headerEl.offsetHeight : 0;
      const bannerEl = document.querySelector(".banner");
      const bannerHeight = bannerEl instanceof HTMLElement && !isMobile ? bannerEl.offsetHeight : 0;
      const bottomNavHeight = isMobile ? 56 : 0;
      setContainerHeight(
        `calc(100vh - ${headerHeight}px - ${bannerHeight}px - ${bottomNavHeight}px)`
      );
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);

    const bannerEl = document.querySelector(".banner");
    const headerEl = document.querySelector("header");
    const ro = new ResizeObserver(updateHeight);
    if (bannerEl instanceof HTMLElement) ro.observe(bannerEl);
    if (headerEl instanceof HTMLElement) ro.observe(headerEl);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of Array.from(m.addedNodes)) {
          if (node instanceof HTMLElement && (node.classList.contains("banner") || node.closest(".banner"))) {
            updateHeight();
            mo.disconnect();
            return;
          }
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("resize", updateHeight);
      ro.disconnect();
      mo.disconnect();
    };
  }, [isMobile]);

  // Reset image load state on slide change
  useEffect(() => {
    setLoaded(false);
  }, [index]);

  if (!slides || slides.length === 0) {
    return (
      <section
        className="relative overflow-hidden text-center bg-cover bg-center transition-all duration-500"
        style={{ height: containerHeight, backgroundColor: styles.bg2 }}
      />
    );
  }

  const current = slides[index];

  // Ensure the overlay is semi-transparent even if theme gives a solid color
  const overlay = withAlpha(styles.bgOverlay || styles.bg2 || "#000000", "80", 0.5);

  return (
    <section
      className="relative overflow-hidden text-center bg-cover bg-center transition-all duration-500"
      style={{
        backgroundImage: `url(${current.image})`,
        height: containerHeight,
        backgroundColor: styles.bg2,
      }}
    >
      {/* Slide images as cross-fade layers */}
      {slides.map((slide, i) => (
        <img
          key={slide.slug}
          src={slide.image}
          alt={slide.title}
          loading="eager"
          className={`
            absolute inset-0 w-full h-full object-cover
            transition-opacity duration-700 ease-in-out
            ${i === index ? "opacity-100" : "opacity-0"}
          `}
          style={{ zIndex: 0 }}
        />
      ))}

      {/* Semi-transparent overlay (kept clickable-through) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: overlay, zIndex: 1 }}
      />

      {/* Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={() => {
              resetTimer();
              setIndex((i) => (i - 1 + slides.length) % slides.length);
            }}
            className="absolute top-1/2 left-4 -translate-y-1/2 p-2 rounded-full cursor-pointer hover:opacity-70 z-10"
            style={{
              backgroundColor: styles.buttonBg,
              border: `1px solid ${styles.textOutline}`,
              color: styles.buttonText,
            }}
            aria-label="Previous Slide"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={() => {
              resetTimer();
              setIndex((i) => (i + 1) % slides.length);
            }}
            className="absolute top-1/2 right-4 -translate-y-1/2 p-2 rounded-full cursor-pointer hover:opacity-70 z-10"
            style={{
              backgroundColor: styles.buttonBg,
              border: `1px solid ${styles.textOutline}`,
              color: styles.buttonText,
            }}
            aria-label="Next Slide"
          >
            <ChevronRight />
          </button>
        </>
      )}

      {/* Slide title and link */}
      <div
        className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center text-center w-full max-w-screen-lg px-4 sm:px-8 z-10"
        style={{ bottom: "25%" }}
      >
        <h2
          className="text-3xl md:text-5xl font-bold mb-6 break-words"
          style={{
            color: styles.buttonText,
            WebkitTextStroke: `1px ${styles.textOutline}`,
            zIndex: 2,
          }}
        >
          {current.title}
        </h2>

        <a
          href={`/par-koledzu/aktualitates/${current.slug}`}
          className="inline-block font-bold text-xl px-8 py-5 rounded transition mb-14 hover:scale-105"
          style={{
            backgroundColor: styles.linkBg,
            color: styles.linkText,
            border: `1px solid ${styles.buttonBorder}`,
            zIndex: 2,
          }}
        >
          UZZINĀT VAIRĀK
        </a>
      </div>

      {/* Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                resetTimer();
                setIndex(i);
              }}
              className="w-3 h-3 rounded-full cursor-pointer"
              style={{
                border: `1px solid ${styles.textOutline}`,
                backgroundColor: i === index ? styles.buttonBorder : styles.bg,
              }}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
