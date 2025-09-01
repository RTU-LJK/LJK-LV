// src/utils/banners.ts
import type { ApiBanner, BannerMap } from "../queries/frontendBanners";

/** Parse banner ids from: '["1008"]' | [1008] | ["1008"] | "1008" | 1008 */
export function parseBannerIds(val: unknown): number[] {
  if (val == null) return [];
  if (Array.isArray(val)) {
    return val.map((v) => Number(v)).filter((n) => Number.isFinite(n));
  }
  if (typeof val === "string") {
    const s = val.trim();
    try {
      const parsed = JSON.parse(s);
      if (Array.isArray(parsed)) {
        return parsed.map((v) => Number(v)).filter((n) => Number.isFinite(n));
      }
    } catch {
      /* not JSON */
    }
    const n = Number(s);
    return Number.isFinite(n) ? [n] : [];
  }
  if (typeof val === "number" && Number.isFinite(val)) {
    return [val];
  }
  return [];
}

/** Build URL using the `image` field from API */
export function getBannerStoredImageUrl(fileName: string): string {
  return `https://ljk.lv/storage/images/banners/${encodeURIComponent(fileName)}`;
}

/** Use `image` field for <img src> */
export function resolveBannerSrc(b: ApiBanner): string {
  return getBannerStoredImageUrl(b.image);
}

/** IDs -> ApiBanner[] using fetched map */
export function lookupBanners(ids: number[], map: BannerMap | undefined): ApiBanner[] {
  if (!map) return [];
  return ids.map((id) => map[id]).filter(Boolean) as ApiBanner[];
}
