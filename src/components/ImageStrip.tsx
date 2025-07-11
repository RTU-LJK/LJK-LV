import { useEffect, useState, useRef, useLayoutEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CONTRAST_THEME } from "../theme/contrastTheme";

interface Slide {
  title: string;
  slug: string;
  image: string;
}

interface Props {
  items: Slide[];
}

export default function ImageStrip({ items }: Props) {
  const [index, setIndex] = useState<number>(0);
  const [contrast, setContrast] = useState<string>(
    () => document.documentElement.getAttribute("data-contrast") || "default"
  );
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  // Detect mobile based on breakpoint
  const [isMobile, setIsMobile] = useState<boolean>(
    () => typeof window !== "undefined" && window.innerWidth <= 898
  );
  const [containerHeight, setContainerHeight] = useState<string>("80vh");

  const timerRef = useRef<number | null>(null);
  const [loaded, setLoaded] = useState<boolean>(false);

  // Auto-rotate timer
  const resetTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }
    timerRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 10000);
  };

  useEffect(() => {
    if (items.length <= 1) return;
    resetTimer();
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [items.length]);

  // Observe contrast mode changes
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

  // Detect window width changes for mobile/desktop
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 898);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Update container height based on header, banner, and bottom nav
  useLayoutEffect(() => {
    const updateHeight = () => {
      const headerEl = document.querySelector("header");
      const headerHeight = headerEl instanceof HTMLElement ? headerEl.offsetHeight : 0;
      const bannerEl = document.querySelector(".banner");
      const bannerHeight = bannerEl instanceof HTMLElement && !isMobile
        ? bannerEl.offsetHeight
        : 0;
      const bottomNavHeight = isMobile ? 56 : 0;
      setContainerHeight(
        `calc(100vh - ${headerHeight}px - ${bannerHeight}px - ${bottomNavHeight}px)`
      );
    };

    // 1) Initial measurement
    updateHeight();

    // 2) Re-measure on window resize
    window.addEventListener("resize", updateHeight);

    // 3) Observe header/banner size changes
    const bannerEl = document.querySelector(".banner");
    const headerEl = document.querySelector("header");
    const ro = new ResizeObserver(updateHeight);
    if (bannerEl instanceof HTMLElement) ro.observe(bannerEl);
    if (headerEl instanceof HTMLElement) ro.observe(headerEl);

    // 4) Observe banner element insertion in DOM
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of Array.from(m.addedNodes)) {
          if (
            node instanceof HTMLElement &&
            (node.classList.contains("banner") || node.closest(".banner"))
          ) {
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

  if (!items || items.length === 0) {
    return (
      <section
        className="relative overflow-hidden text-center bg-cover bg-center transition-all duration-500"
        style={{ height: containerHeight, backgroundColor: styles.bg2 }}
      />
    );
  }

  const current = items[index];

  return (
    <section
      className="relative overflow-hidden text-center bg-cover bg-center transition-all duration-500"
      style={{
        backgroundImage: `url(${current.image})`,
        height: containerHeight,
      }}
    >
      {/* Overlay image for smooth loading */}
      <img
        src={current.image}
        loading="eager"
        alt={current.title}
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: styles.bgOverlay }}
      />

      {/* Navigation arrows */}
      {items.length > 1 && (
        <>
          <button
            onClick={() => {
              resetTimer();
              setIndex((i) => (i - 1 + items.length) % items.length);
            }}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 p-2 rounded-full cursor-pointer hover:opacity-70"
            style={{
              backgroundColor: styles.buttonBg,
              border: `1px solid ${styles.textOutline}`,
              color: styles.buttonText,
              pointerEvents: "auto",
              zIndex: "20"
            }}
            aria-label="Previous Slide"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={() => {
              resetTimer();
              setIndex((i) => (i + 1) % items.length);
            }}
            className="absolute top-1/2 right-4 transform -translate-y-1/2 p-2 rounded-full cursor-pointer hover:opacity-70"
            style={{
              backgroundColor: styles.buttonBg,
              border: `1px solid ${styles.textOutline}`,
              color: styles.buttonText,
              pointerEvents: "auto",
              zIndex: "20"
            }}
            aria-label="Next Slide"
          >
            <ChevronRight />
          </button>
        </>
      )}

      {/* Slide title and link */}
      <div
        className="absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center text-center w-full max-w-screen-lg px-4 sm:px-8 z-10"
        style={{ bottom: "25%" }}
      >
        <h2
          className="text-3xl md:text-5xl font-bold mb-6 whitespace-normal md:whitespace-nowrap"
          style={{
            color: styles.buttonText,
            WebkitTextStroke: `1px ${styles.textOutline}`,
          }}
        >
          {current.title}
        </h2>

        <a
          href={`/aktualitates/${current.slug}`}
          className="inline-block font-bold text-xl px-8 py-5 rounded transition mb-14 hover:scale-105"
          style={{
            backgroundColor: styles.linkBg,
            color: styles.linkText,
            border: `1px solid ${styles.buttonBorder}`,
          }}
        >
          UZZINĀT VAIRĀK
        </a>
      </div>

      {/* Indicators */}
      {items.length > 1 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
          {items.map((_, i) => (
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