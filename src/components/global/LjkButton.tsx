import { Link } from "react-router-dom";
import { useContrast } from "../../hooks/useContrast";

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
  const { styles, contrast } = useContrast();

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
    <Link to={href} className={commonClasses} style={style}>
      {label}
    </Link>
  ) : (
    <Link to={href} className={commonClasses} style={style}>
      {label}
    </Link>
  );
}
