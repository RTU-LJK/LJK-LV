// src/components/articlePage/ArticleBanner.tsx
import { useMemo } from "react";
import { useContrast } from "../../hooks/useContrast";
import { useFrontendBanners } from "../../queries/frontendBanners";
import { lookupBanners, parseBannerIds, resolveBannerSrc } from "../../utils/banners";

type Props = {
  /** Raw article.banners: '["1008"]' | [1008] | ["1008"] | "1008" | 1008 */
  articleBanners: unknown;
  ariaLabel?: string;
  onBannerClick?: (bannerId: number) => void;
};

export default function ArticleBanners({
  articleBanners,
  ariaLabel = "Raksta baneri",
  onBannerClick,
}: Props) {
  const { styles } = useContrast();
  const borderSubtle = `${styles.text}33`;

  const ids = useMemo(() => parseBannerIds(articleBanners), [articleBanners]);
  const { data: bannerMap, isLoading, isError } = useFrontendBanners();
  const banners = useMemo(() => lookupBanners(ids, bannerMap), [ids, bannerMap]);

  if (isLoading) {
    return (
      <div aria-label={ariaLabel} className="my-6">
        {Array.from({ length: Math.max(1, ids.length || 1) }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-xl mx-auto"
            style={{
              width: "100%",
              height: "200px",
              background: styles.bg2,
              border: `1px solid ${borderSubtle}`,
            }}
          />
        ))}
      </div>
    );
  }

  if (isError || banners.length === 0) return null;

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className="my-6 flex flex-col items-center gap-6"
    >
      {banners.map((b) => {
        const src = resolveBannerSrc(b);
        const handle = () => onBannerClick?.(b.id);
        return (
          <button
            key={b.id}
            type="button"
            onClick={handle}
            className="w-full"
            style={{
              border: `1px solid ${borderSubtle}`,
              background: styles.bg2,
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <img
              src={src}
              alt={b.name}
              decoding="async"
              loading="lazy"
              className="w-full h-auto object-contain mx-auto"
              style={{ display: "block" }}
            />
          </button>
        );
      })}
    </div>
  );
}
