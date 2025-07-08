import { Cookie } from "lucide-react";
import { useConsent } from "../../state/ConsentContext";
import { useEffect, useState } from "react";

export default function CookieButton() {
  const { setOpen } = useConsent();
  const [contrast, setContrast] = useState("default");

  useEffect(() => {
    const updateContrast = () => {
      setContrast(document.documentElement.getAttribute("data-contrast") || "default");
    };
    updateContrast();

    const observer = new MutationObserver(updateContrast);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => observer.disconnect();
  }, []);

  const isDefault = contrast === "default";
  const bgColor = isDefault ? "#1B6250" : "var(--bg-color)";
  const iconColor = isDefault ? "#ffffff" : "var(--text-color)";
  const borderColor = isDefault ? "#ffffff" : "var(--text-color)";

  return (
    <button
      className={`fixed z-41 w-12 h-12 rounded-full flex items-center justify-center transition duration-300 cursor-pointer
        left-4 bottom-[4.5rem] min-[899px]:bottom-4`}


      onClick={() => setOpen(true)}
      style={{
        backgroundColor: bgColor,
        color: iconColor,
        border: `1px solid ${borderColor}`,
      }}
      aria-label="Sīkdatņu iestatījumi"
    >
      <Cookie className="w-6 h-6" style={{ color: iconColor }} />
    </button>
  );
}
