// src/components/CookieButton.tsx
import { Cookie } from "lucide-react";
import { useConsent } from "../../state/ConsentContext";
import { useEffect, useState } from "react";
import { CONTRAST_THEME } from "../../theme/contrastTheme";

export default function CookieButton() {
  const { open, setOpen } = useConsent();
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  const [hasConsent, setHasConsent] = useState(false);

  // Watch contrast-mode changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setContrast(
        document.documentElement.getAttribute("data-contrast") || "default"
      );
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => observer.disconnect();
  }, []);

  // Check for existing consent cookie
  useEffect(() => {
    const found = !!document.cookie.match(
      /(^|;) ?liepajas_jurniecibas_koledza_cookie_consent=([^;]*)(;|$)/
    );
    setHasConsent(found);
  }, [open]);

  // Hide button only if NO consent yet
  if (!hasConsent) return null;

  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  return (
    <button
      onClick={() => setOpen(!open)}       // <-- toggle now
      aria-label="Sīkdatņu iestatījumi"
      className="cookie-button
        fixed z-50 w-12 h-12 rounded-full flex items-center justify-center
        transition hover:scale-105  duration-300 cursor-pointer left-4 bottom-[4.5rem]
        min-[899px]:bottom-4
      "
      style={{
        backgroundColor: styles.element ?? styles.bg,
        color: styles.buttonText,
        border: `1px solid ${styles.buttonText}`,
      }}
    >
      <Cookie className="w-6 h-6" />
    </button>
  );
}
