import { useEffect, useState } from "react";
import { CONTRAST_THEME } from "../../theme/contrastTheme";
import { Link } from "react-router-dom";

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

  const commonClasses = `
    ${sizeMap[size]} rounded text-center font-medium
    transition transform hover:scale-105 ${className}
  `.trim();

  const style = {
    backgroundColor: contrast === "default" ? styles.linkBg : "transparent",
    border: `1px solid ${
      contrast === "default" ? styles.linkBg : styles.text
    }`,
    color: contrast === "default" ? styles.linkText : styles.text,
  };

  const isExternal = href.startsWith("http");

  return isExternal ? (
    <a href={href} className={commonClasses} style={style}>
      {label}
    </a>
  ) : (
    <Link to={href} className={commonClasses} style={style}>
      {label}
    </Link>
  );
}
