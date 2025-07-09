import { useEffect, useState, useRef } from "react";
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

export default function Imagestrip({ items }: Props) {
  const [index, setIndex] = useState(0);
  const [contrast, setContrast] = useState<string>(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;


  const timerRef = useRef<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  // Function to (re)start the 10s auto-rotate timer
  const resetTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }
    timerRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 10000);
  };

  // Initialize and clean up auto-rotate
  useEffect(() => {
    if (items.length <= 1) return;
    resetTimer();
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [items.length]);

  // Listen for contrast-mode changes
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

  const next = () => {
    resetTimer();
    setIndex((i) => (i + 1) % items.length);
  };

  const prev = () => {
    resetTimer();
    setIndex((i) => (i - 1 + items.length) % items.length);
  };
  useEffect(() => {
    setLoaded(false);
  }, [index]);

  if (!items || items.length === 0) {
    return (
      <section
        className="relative overflow-hidden text-center bg-cover bg-center transition-all duration-500"
        style={{ height: "80vh", backgroundColor: styles.bg2 }}
      ></section>
    );
  }

  const current = items[index];

  return (
    <section
      className="relative overflow-hidden text-center bg-cover bg-center transition-all duration-500"
      style={{
        backgroundImage: `url(${current.image})`,
        height: "80vh",
      }}
    >
      {/* Overlay using the same image to cover before bg loads */}
      <img
        src={current.image}
        loading="lazy"
        alt={current.title}
        onLoad={() => setLoaded(true)}
        className={
          `absolute inset-0 w-full h-full object-cover
           transition-opacity duration-700 ease-in-out
           ${loaded ? "opacity-100" : "opacity-0"}`
        }
      />
      <div className="absolute inset-0" style={{ backgroundColor: styles.bgOverlay }} />

      {/* Navigation Arrows */}
      {items.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute top-1/2 left-4 transform -translate-y-1/2 p-2 rounded-full cursor-pointer hover:opacity-70"
            style={{
              backgroundColor: styles.buttonBg,
              border: `1px solid ${styles.textOutline}`,
              color: styles.buttonText,
            }}
            aria-label="Iepriekšējā bilde"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={next}
            className="absolute top-1/2 right-4 transform -translate-y-1/2 p-2 rounded-full cursor-pointer hover:opacity-70"
            style={{
              backgroundColor: styles.buttonBg,
              border: `1px solid ${styles.textOutline}`,
              color: styles.buttonText,
            }}
            aria-label="Nākamā bilde"
          >
            <ChevronRight />
          </button>
        </>
      )}

      {/* Title & Fixed Button */}
      <div
        className="
          absolute left-1/2 transform -translate-x-1/2
          flex flex-col items-center text-center
          w-full max-w-screen-lg px-4 sm:px-8 z-10
        "
        style={{ bottom: "25%" }}
      >
        <h2
          className="text-3xl md:text-5xl font-bold mb-15 whitespace-normal md:whitespace-nowrap"
          style={{
            color: styles.buttonText,
            WebkitTextStroke: `1px ${styles.textOutline}`,
          }}
        >
          {current.title}
        </h2>

        <a
          href={`/aktualitates/${current.slug}`}
          className="inline-block font-bold text-xl px-8 py-4 rounded transition mb-12 hover:scale-105"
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
