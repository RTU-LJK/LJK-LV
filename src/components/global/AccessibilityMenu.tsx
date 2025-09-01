import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { CONTRAST_THEME } from "../../theme/contrastTheme";

interface Props {
  initialContrast: string;
  onSelectContrast: (mode: string) => void;
  maskEnabled: boolean;
  toggleMask: () => void;
  onClose: () => void;
}

export default function AccessibilityMenu({
  onSelectContrast,
  onClose,
}: Props) {
  const [fontSize, setFontSize] = useState("100%");
  const [contrast, setContrast] = useState<string>(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 898;

  // Watch for contrast attr changes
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

  const handleFontSizeChange = (size: string) => {
    setFontSize(size);
    document.documentElement.style.fontSize = size;
  };

  const handleSelectContrast = (mode: string) => {
    document.documentElement.setAttribute("data-contrast", mode);
    document.cookie = `contrastMode=${mode}; path=/; max-age=${60 * 60 * 24 * 30}`;
    setContrast(mode);
    onSelectContrast(mode);
  };

  const contrastOptions = [
    { mode: "default", label: "Noklusēts" },
    { mode: "contrast-1", label: "Melns uz balta" },
    { mode: "contrast-2", label: "Balts uz melna" },
    { mode: "contrast-3", label: "Melns uz dzeltena" },
    { mode: "contrast-4", label: "Dzeltens uz melna" },
  ];

  return (
    <div
      className={
        isMobile
          ? "fixed bottom-[54px] left-0 w-full rounded-t-2xl max-h-[90vh] overflow-y-auto px-4 py-6"
          : "absolute right-50 w-75 shadow-lg p-4"
      }
      style={{
        backgroundColor: styles.bg,
        color: styles.text,
        border: `1px solid ${styles.buttonBorder}`,
        zIndex: 55,
      }}
    >
      <button
        onClick={onClose}
        aria-label="Aizvērt piekļūstamības izvēlni"
        className="absolute top-2 right-5 text-3xl font-bold cursor-pointer transition-colors"
        style={{ color: styles.text, backgroundColor: 'transparent', borderRadius: '0.25rem' }}
        onMouseEnter={e => (e.currentTarget.style.color = styles.element || "#f8f9fa")}
        onMouseLeave={e => (e.currentTarget.style.color = styles.text || "#f8f9fa")}
      >
        ×
      </button>

      <h3 className="font-semibold mb-3">Piekļūstamības iestatījumi</h3>

      {/* Font Size Controls */}
      <div className="mb-4">
        <div className="font-medium mb-2">Fonta Izmērs</div>
        <div className="flex gap-2">
          {["100%", "150%", "200%"].map((size) => {
            const isActive = fontSize === size;
            return (
              <button
                key={size}
                onClick={() => handleFontSizeChange(size)}
                style={{
                  border: `1px solid ${styles.buttonBorder}`,
                  backgroundColor: isActive ? styles.element : "transparent",
                  color: isActive ? styles.buttonText : styles.text,
                  borderRadius: '0.25rem',
                  padding: '0.25rem 0.5rem',
                  cursor: 'pointer'
                }}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contrast Options */}
      <div className="mb-4">
        <div className="font-medium mb-2">Kontrasts</div>
        <div className="flex gap-2 flex-wrap">
          {contrastOptions.map((opt) => {
            const optStyles = CONTRAST_THEME[opt.mode] || CONTRAST_THEME.default;
            const Icon = opt.mode === 'default' ? EyeOff : Eye;
            return (
              <button
                key={opt.mode}
                onClick={() => {
                  handleSelectContrast(opt.mode);
                }}
                title={opt.label}
                style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: optStyles.bg,
                  border: `1px solid ${styles.buttonBorder}`,
                  borderRadius: '0.25rem',
                  cursor: 'pointer',
                }}
              >
                <Icon
                  style={{
                    color: optStyles.text,
                    width: '1.5rem',
                    height: '1.5rem',
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Mask Toggle */}
      <div>
        <button className="mt-4"
          onClick={() => window.location.href = '/pieklustamiba'}
          style={{
            width: '100%',
            padding: '0.5rem',
            border: `1px solid ${styles.buttonBorder}`,
            backgroundColor: styles.linkBg,
            color: styles.linkText,
            borderRadius: '0.25rem',
            cursor: 'pointer'
          }}
        >
          Lasīt vairāk
        </button>
      </div>
    </div>
  );
}
