// src/utils/articleMedia.ts
// Unified helpers for media flags + URLs (supports arrays, objects, or JSON strings)

export type GalleryImage = { image: string; description?: string };

/** Accept object, array, JSON string, or falsy */
export function hasGallery(media: unknown): boolean {
  if (!media) return false;

  if (Array.isArray(media)) return media.length > 0;

  if (typeof media === "string") {
    try {
      const parsed = JSON.parse(media);
      if (Array.isArray(parsed)) return parsed.length > 0;
      if (parsed && typeof parsed === "object") return Object.keys(parsed as object).length > 0;
      return false;
    } catch {
      return false;
    }
  }

  if (typeof media === "object") {
    return Object.keys(media as object).length > 0;
  }

  return false;
}

/** Normalize gallery payload into an array of { image, description } */
export function extractGallery(media: unknown): GalleryImage[] {
  if (!media) return [];

  if (Array.isArray(media)) {
    // Expect [{ image, description }]
    return (media as any[])
      .map((x) => ({
        image: typeof x?.image === "string" ? x.image : "",
        description: typeof x?.description === "string" ? x.description : "",
      }))
      .filter((g) => g.image);
  }

  if (typeof media === "string") {
    try {
      const parsed = JSON.parse(media);
      if (Array.isArray(parsed)) return extractGallery(parsed);
      if (parsed && typeof parsed === "object") return extractGallery(Object.values(parsed));
    } catch {
      return [];
    }
  }

  if (typeof media === "object") {
    return extractGallery(Object.values(media as Record<string, any>));
  }

  return [];
}

/* ---------- Video helpers ---------- */

type VideoItem = { link?: string; description?: string } | null | undefined;

/** Accept array or JSON string that parses to array; backend column is singular: `video` */
export function hasVideo(video: unknown): boolean {
  let arr: VideoItem[] = [];
  if (Array.isArray(video)) {
    arr = video as VideoItem[];
  } else if (typeof video === "string") {
    try {
      const parsed = JSON.parse(video);
      if (Array.isArray(parsed)) arr = parsed as VideoItem[];
    } catch {
      // ignore
    }
  }
  return arr.some((v) => typeof v?.link === "string" && v.link.trim().length > 0);
}

export function toYouTubeEmbeds(video: unknown): string[] {
  let arr: VideoItem[] = [];
  if (Array.isArray(video)) {
    arr = video as VideoItem[];
  } else if (typeof video === "string") {
    try {
      const parsed = JSON.parse(video);
      if (Array.isArray(parsed)) arr = parsed as VideoItem[];
    } catch {
      // ignore
    }
  }
  return arr
    .map((v) => (v?.link || "").trim())
    .filter(Boolean)
    .map((id) => `https://www.youtube.com/embed/${encodeURIComponent(id)}`);
}

/* ---------- URL helpers ---------- */

/** Always resolve gallery images against ljk.lv, even in local dev */
export function getGalleryImageUrl(file: string): string {
  if (!file) return "";
  if (/^https?:\/\//i.test(file)) {
    // Replace dev host with production host if needed
    try {
      const u = new URL(file);
      u.host = "ljk.lv";
      u.protocol = "https:";
      return u.toString();
    } catch {
      return file;
    }
  }
  // Build absolute path on prod host
  return `https://ljk.lv/storage/photos/article/gallery/${file}`;
}
