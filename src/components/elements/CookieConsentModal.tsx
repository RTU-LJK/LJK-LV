import { useEffect, useState, useRef } from "react";
import { useConsent } from "../../state/ConsentContext";
import { ChevronDown, ChevronUp } from "lucide-react";
import { CONTRAST_THEME } from "../../theme/contrastTheme";

export default function CookieConsentModal() {
  const { open, setOpen } = useConsent();
  const [expanded, setExpanded] = useState(false);
  const [contrast, setContrast] = useState("default");
  const [hasConsent, setHasConsent] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setContrast(document.documentElement.getAttribute("data-contrast") || "default");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const consent = document.cookie.match(
      /(^|;) ?liepajas_jurniecibas_koledza_cookie_consent=([^;]*)(;|$)/
    );
    setHasConsent(!!consent);
    if (!consent) setOpen(true);
  }, []);

  // Outside click to close (only if hasConsented)
  useEffect(() => {
    if (!open || !hasConsent) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        modalRef.current && 
        !modalRef.current.contains(target) &&
+       !target.closest('.cookie-button') 
        
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open, hasConsent, setOpen]);

  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  const setCookie = (value: string) => {
    document.cookie = `liepajas_jurniecibas_koledza_cookie_consent=${value}; path=/; max-age=31536000`;
    setHasConsent(true);
  };

  const acceptAll = () => {
    setCookie("essential,analytics,marketing");
    setOpen(false);
  };

  const acceptOnlyEssential = () => {
    setCookie("essential");
    setOpen(false);
  };

  if (!open) return null;

  // Detect if device is mobile (simple check)
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768;

  // Position modal above CookieButton if consent already given (opened by button)
  const modalPositionClass = hasConsent
    ? isMobile
      ? "bottom-32 left-2 right-2 z-40"   // e.g. more compact on mobile
      : "bottom-30 left-4 z-40"
    : isMobile
      ? "bottom-20 left-0 right-2 z-50"    // when no consent & mobile
      : "bottom-5 left-4 z-50";

  return (
    <div className={`fixed ${modalPositionClass} z-50 max-w-xs w-full text-sm`}>
      <div
        ref={modalRef}
        className="p-4 rounded-md border shadow-lg"
        style={{
          backgroundColor: styles.bg,
          color: styles.text,
          border: `1px solid ${styles.buttonBorder}`,
        }}
      >
        <h2 className="text-base font-semibold mb-2" style={{ color: styles.text }}>Mēs izmantojam sīkdatnes</h2>
        <p className="mb-4 text-sm" style={{ color: styles.text }}>
          Šī vietne izmanto sīkdatnes, lai uzlabotu kopējo lietotāja pieredzi.
        </p>

        <div className="flex flex-col gap-2 mb-3">
          <button
            onClick={acceptOnlyEssential}
            className="w-full px-4 py-2 cursor-pointer rounded font-medium"
            style={{ backgroundColor: styles.element, color: styles.buttonText }}
          >
            Tikai būtiskās
          </button>
          <button
            onClick={acceptAll}
            className="w-full px-4 py-2 cursor-pointer rounded font-medium"
            style={{ backgroundColor: styles.element, color: styles.buttonText }}
          >
            Pieņemt visu
          </button>
        </div>

        {/* Toggle */}
        <div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center cursor-pointer justify-between w-full text-sm font-medium mt-1 focus:outline-none"
            style={{ color: styles.text }}
            aria-expanded={expanded}
          >
            Pielāgot
            {expanded ? <ChevronUp size={18} style={{ color: styles.text }} /> : <ChevronDown size={18} style={{ color: styles.text }} />}
          </button>
        </div>

        {/* Expanded settings */}
        {expanded && (
          <div className="mt-3 border-t pt-3 text-sm space-y-3" style={{ borderColor: styles.buttonBorder, color: styles.text }}>
            <div>
              <div className="flex justify-between items-center">
                <span className="font-medium" style={{ color: styles.text }}>Būtiskās sīkdatnes</span>
                <div
                  className="relative inline-block w-10 h-6 rounded-full opacity-100 cursor-not-allowed"
                  style={{ backgroundColor: hasConsent ? '#22c55e' : '#d1d5db' }} // green if accepted, gray if not
                  title="Obligāti aktīvas"
                >
                  <div
                    className="absolute top-0.5 w-5 h-5 rounded-full shadow transition"
                    style={{ left: hasConsent ? '18px' : '1px', backgroundColor: '#e5e7eb', border: '2px solid #fff' }}
                  />
                </div>
              </div>

              <p className="text-xs mt-1" style={{ color: styles.text }}>
                Ir dažas sīkdatnes, kuras mums ir jāiekļauj, lai noteiktas tīmekļa lapas varētu darboties. Tāpēc tās neprasa jūsu piekrišanu.
              </p>
              <a
                href="/sikdatnu-politika"
                className="text-xs underline mt-1 inline-block"
                style={{ color: styles.highlight }}
              >
                Vairāk informācijas
              </a>
            </div>
            <div className="pt-2">
              <button
                onClick={acceptOnlyEssential}
                className="w-full px-4 py-2 cursor-pointer rounded font-medium"
                style={{ backgroundColor: styles.element, color: styles.buttonText }}
              >
                Saglabāt iestatījumus
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
