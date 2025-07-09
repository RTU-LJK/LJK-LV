import {
  useState,
  useEffect,
  useRef,
  useLayoutEffect,
} from "react";
import { CONTRAST_THEME } from "../theme/contrastTheme";

interface Partner {
  name: string;
  logo: string;
  url?: string;
}

const PARTNERS: Partner[] = [
  { name: "IZM", logo: "/images/partners/IZM-logo.png", url: "https://izm.gov.lv/lv" },
  { name: "Partneris 2", logo: "/images/partners/OJ-logo.jpg", url: "https://ojcrewriga.com/" },
  { name: "Partneris 2", logo: "/images/partners/LKMA-logo.png", url: "https://lkma.lv" },
  { name: "ANMB", logo: "/images/partners/ANMB-logo.png", url: "https://www.anmb.ro/eng/" },
  { name: "LJA", logo: "/images/partners/LJA-logo.png", url: "https://rtu.lv/lv/lja" },
  { name: "Liepaja SEZ", logo: "/images/partners/LSEZ-logo.png", url: "https://liepaja-sez.lv/" },
  { name: "Partneris 4", logo: "/images/partners/SM-logo.png", url: "https://sam.gov.lv" },
  { name: "RTU", logo: "/images/partners/RTU-logo.png", url: "https://rtu.lv" },
  { name: "Ultramarin", logo: "/images/partners/Ultramarine-logo.jpg", url: "https://ultramarin.lv/" },
  { name: "Partneris 6", logo: "/images/partners/LJS-logo.png", url: "https://ljs.lv" },
  { name: "LJA", logo: "/images/partners/LJAdminstracija-logo.png", url: "https://lja.lv" },
  {name: "Partneris 8", logo: "/images/partners/LTMA-logo.png", url: "https://lajm.lt" },
  {name: "LSC Group", logo: "/images/partners/LSC-logo.png", url: "https://lscgroup.lv" },
  {name: "Boskalis", logo: "/images/partners/boskalis-logo.jpg", url: "https://boskalis.com" },
  {name: "Boskalis", logo: "/images/partners/VILNIUS-TECH-LT.png", url: "https://boskalis.com" },
];

const TRIPLE = [...PARTNERS, ...PARTNERS, ...PARTNERS];
const BASE = PARTNERS.length;

export default function Partneri() {
  // --- contrast theme hookup ---
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setContrast(document.documentElement.getAttribute("data-contrast") || "default")
    );
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => obs.disconnect();
  }, []);
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  // --- slider refs & state ---
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(getVisibleCount());
  const [slideWidth, setSlideWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(BASE);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const timerRef = useRef<number | undefined>(undefined);

  // how many logos to show per view
  function getVisibleCount() {
    const w = window.innerWidth;
    if (w >= 1024) return 3;   // desktop
    if (w >= 768)  return 2;   // tablet
    return 1;                   // mobile
  }

  // update visibleCount on resize
  useEffect(() => {
    const onResize = () => setVisibleCount(getVisibleCount());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // measure slideWidth once per visibleCount change
  useLayoutEffect(() => {
    const updateSizes = () => {
      if (!wrapperRef.current) return;
      const cw = wrapperRef.current.clientWidth;
      const w  = cw / visibleCount;
      setSlideWidth(w);
      if (trackRef.current) {
        trackRef.current.style.width = `${w * TRIPLE.length}px`;
      }
    };
    updateSizes();
    window.addEventListener("resize", updateSizes);
    return () => window.removeEventListener("resize", updateSizes);
  }, [visibleCount]);

  // auto-scroll
  const clearAuto = () => {
    if (timerRef.current != null) {
      clearInterval(timerRef.current);
      timerRef.current = undefined;
    }
  };
  const startAuto = () => {
    clearAuto();
    timerRef.current = window.setInterval(() => {
      setTransitionEnabled(true);
      setCurrentIndex(i => i + 1);
    }, 3000);
  };
  useEffect(() => {
    startAuto();
    const onVis = () => {
      document.visibilityState === "visible" ? startAuto() : clearAuto();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearAuto();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [visibleCount]);

  // manual nav
  const handlePrev = () => {
    setTransitionEnabled(true);
    setCurrentIndex(i => i - 1);
    startAuto();
  };
  const handleNext = () => {
    setTransitionEnabled(true);
    setCurrentIndex(i => i + 1);
    startAuto();
  };

  // on real transition end, loop if we’re in a clone zone
  const handleTransitionEnd = () => {
    if (currentIndex >= BASE * 2) {
      setTransitionEnabled(false);
      setCurrentIndex(BASE);
    } else if (currentIndex < BASE) {
      setTransitionEnabled(false);
      setCurrentIndex(BASE + (currentIndex % BASE));
    }
  };

  return (
    <section style={{ backgroundColor: styles.bg, color: styles.text, padding: "6rem 0" }}>
      <div
        ref={wrapperRef}
        className="relative max-w-screen-xl mx-auto px-4 overflow-hidden"
      >
        <div
          ref={trackRef}
          className={`flex ${transitionEnabled ? "transition-transform duration-500 ease-in-out" : ""}`}
          style={{ transform: `translateX(-${currentIndex * slideWidth}px)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {TRIPLE.map(({ name, logo, url }, idx) => (
            <a
              key={idx}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity filter grayscale hover:grayscale-0"
              style={{ width: slideWidth, padding: "1rem" }}
            >
              <img src={logo} alt={name} className="max-h-20" />
            </a>
          ))}
        </div>

        <button
          onClick={handlePrev}
          style={{ backgroundColor: styles.highlight, color: styles.bg }}
          className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded shadow hover:opacity-80 transition-opacity cursor-pointer"
        >‹</button>

        <button
          onClick={handleNext}
          style={{ backgroundColor: styles.highlight, color: styles.bg }}
          className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded shadow hover:opacity-80 transition-opacity cursor-pointer"
        >›</button>
      </div>
    </section>
  );
}
