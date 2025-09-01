import { useEffect } from "react";
import { Compass } from "lucide-react";
import { useContrast } from "../../hooks/useContrast";

interface LoaderProps {
  text?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  /** Keep it centered on screen */
  fullscreen?: boolean;
  /** Disable page scrolling while loader is shown */
  lockScroll?: boolean;
}

export const Loader = ({
  text,
  size = "lg",
  className = "",
  fullscreen = true,
  lockScroll = true,
}: LoaderProps) => {
  const sizeMap = { sm: 32, md: 48, lg: 64, xl: 80 };
  const containerSizeMap = { sm: "w-8 h-8", md: "w-12 h-12", lg: "w-16 h-16", xl: "w-20 h-20" };
  const { styles } = useContrast();

  // Robust scroll lock: no overlay, no scroll, no jump on release
  useEffect(() => {
    if (!fullscreen || !lockScroll) return;
    if (typeof window === "undefined" || typeof document === "undefined") return;

    const { body, documentElement: html } = document;

    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlPaddingRight = html.style.paddingRight;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyWidth = body.style.width;
    const prevBodyPaddingRight = body.style.paddingRight;

    const scrollY = window.scrollY;

    // Calculate scrollbar width (0 if none)
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    // Lock
    html.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      // Add compensation so content doesn't shift when the scrollbar disappears
      html.style.paddingRight = `${scrollbarWidth}px`;
      body.style.paddingRight = `${scrollbarWidth}px`;
    }
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";

    return () => {
      // Restore
      html.style.overflow = prevHtmlOverflow;
      html.style.paddingRight = prevHtmlPaddingRight;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.width = prevBodyWidth;
      body.style.paddingRight = prevBodyPaddingRight;

      window.scrollTo(0, scrollY);
    };
  }, [fullscreen, lockScroll]);

  return (
    <div
      role="status"
      aria-busy="true"
      // Invisible, fixed, centered container. No blur, no backdrop.
      className={
        fullscreen
          ? `fixed inset-0 z-[9999] grid place-items-center pointer-events-none ${className}`
          : `flex flex-col items-center gap-3 ${className}`
      }
      // No background/overlay styles at all.
    >
      <div className="flex flex-col items-center gap-3 pointer-events-none">
        <div className={`inline-flex items-center justify-center ${containerSizeMap[size]}`}>
          <div className="animate-spin" style={{ animationDuration: "3s" }}>
            <Compass size={sizeMap[size]} style={{ color: styles.highlight }} />
          </div>
        </div>
        {text && (
          <p className="text-sm font-medium" style={{ color: styles.text }}>
            {text}
          </p>
        )}
      </div>
    </div>
  );
};
