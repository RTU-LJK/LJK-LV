// .env expected:
// VITE_IMAGE_BASE_URL=https://ljk.lv/storage/photos/article
// Final: {IMAGE_BASE}/framed/{size}/{uuid}.jpg

const RAW_BASE = (import.meta as any)?.env?.VITE_IMAGE_BASE_URL;
// Hard fallback so you never get root-relative paths in prod/dev:
const DEFAULT_IMAGE_BASE = 'https://ljk.lv/storage/photos/article';

const IMAGE_BASE: string = (() => {
  if (typeof RAW_BASE === 'string' && RAW_BASE.trim()) {
    return RAW_BASE.replace(/\/+$/, '');
  }
  // eslint-disable-next-line no-console
  console.warn('VITE_IMAGE_BASE_URL missing; using hard fallback:', DEFAULT_IMAGE_BASE);
  return DEFAULT_IMAGE_BASE;
})();

const UUID_RE =
  /[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}/i;
const EXT_RE = /\.[a-z0-9]{2,8}(\?.*)?$/i;

export function getArticleImageUrl(
  imageId?: string | null,
  size: number | string = 1200 // change to 800 if that’s your default
): string | null {
  if (!imageId) return null;
  const val = String(imageId).trim();

  // Extract UUID from anything (raw UUID or wrong absolute URL like http://127.0.0.1:8000/storage/<uuid>)
  const uuidMatch = val.match(UUID_RE);
  if (uuidMatch && (!EXT_RE.test(val) || /\/storage\//i.test(val))) {
    return `${IMAGE_BASE}/framed/${size}/${uuidMatch[0]}.jpg`;
  }

  // Already a proper absolute or root-relative URL? keep as-is
  if (val.startsWith('http://') || val.startsWith('https://') || val.startsWith('/')) {
    return val;
  }

  // Plain UUID
  if (UUID_RE.test(val)) {
    return `${IMAGE_BASE}/framed/${size}/${val}.jpg`;
  }

  // Relative path fallback
  return `/${val.replace(/^\/+/, '')}`;
}
