// src/components/articles/Hero.tsx
import { useContrast } from "../../hooks/useContrast";

export default function Hero({ src, alt, height = 460 }: { src?: string | null; alt: string; height?: number }) {
  const { styles } = useContrast();
  if (!src) return null;

  return (
    <div
      className="hero-wrap group relative mb-3 w-full max-w-full overflow-hidden rounded-lg"
      style={{
        height,
        background: styles.bg2,
      }}
      // Allow keyboard users to trigger the same visual affordance
      tabIndex={0}
    >
      <img
        src={src}
        alt={alt}
        loading="eager"
        className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out will-change-transform group-hover:scale-[1.03] group-focus-within:scale-[1.06]"
        style={{
          display: "block",
        }}
      />
    </div>
  );
}
