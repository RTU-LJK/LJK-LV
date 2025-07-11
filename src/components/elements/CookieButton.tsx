// src/components/CookieButton.tsx
import { Cookie } from "lucide-react";
import { useConsent } from "../../state/ConsentContext";
import { useEffect, useState } from "react";
import { CONTRAST_THEME } from "../../theme/contrastTheme";

export default function CookieButton() {
  const { setOpen } = useConsent();
  const [contrast, setContrast] = useState<string>(
    document.documentElement.getAttribute("data-contrast") || "default"
  );

  useEffect(() => {
    const updateContrast = () => {
      setContrast(
        document.documentElement.getAttribute("data-contrast") || "default"
      );
    };
    updateContrast();
    const observer = new MutationObserver(updateContrast);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => observer.disconnect();
  }, []);

  // Izvelkam stilu no tavas tēmas konfigurācijas
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  return (
    <button
      onClick={() => setOpen(true)}
      aria-label="Sīkdatņu iestatījumi"
      className={`
        fixed z-50 w-12 h-12 rounded-full flex items-center justify-center
        transition duration-300 cursor-pointer left-4 bottom-[4.5rem]
        min-[899px]:bottom-4
      `}
      style={{
        // piemērā izmantojam styles.element kā pogas bg un styles.text kā ikonas krāsu.
        backgroundColor: styles.element ?? styles.bg,
        color: styles.buttonText,
        border: `1px solid ${styles.buttonText}`,
      }}
    >
      <Cookie className="w-6 h-6" />
    </button>
  );
}
