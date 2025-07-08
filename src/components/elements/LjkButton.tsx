import { useEffect, useState } from "react";
import { CONTRAST_THEME } from "../../theme/contrastTheme";

interface LjkButtonProps {
  label: string;
  href: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function LjkButton({
  label,
  href,
  size = "md",
  className = "",
}: LjkButtonProps) {
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute("data-contrast") || "default"
  );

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

  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  // Default = filled green, contrast = outlined
  const backgroundColor =
    contrast === "default" ? styles.linkBg : "transparent";
  const borderColor =
    contrast === "default" ? styles.linkBg : styles.text;
  const color = contrast === "default" ? styles.linkText : styles.text;

  return (
    <a
      href={href}
      className={`
        ${sizeMap[size]} rounded text-center font-medium
        transition transform hover:scale-105 ${className}
      `}
      style={{
        backgroundColor,
        border: `1px solid ${borderColor}`,
        color,
      }}
    >
      {label}
    </a>
  );
}
