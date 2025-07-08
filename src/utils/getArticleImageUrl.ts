const IMAGE_BASE = import.meta.env.VITE_IMAGE_BASE_URL ?? '';

/**
 * Pārvērš attēla ID par pilnu URL ar izvēlēto izmēru.
 * Piemērs rezultātam:
 *   https://ljk.lv/storage/photos/article/framed/800/ID.jpg
 *
 * @param imageId - bilde faila UUID vai nosaukums
 * @param size - izvēlētais izmērs (default 800)
 * @returns Pilns attēla URL vai null
 */
export function getArticleImageUrl(
  imageId?: string,
  size: string = '800'
): string | null {
  if (!imageId || !IMAGE_BASE) {
    console.warn('getArticleImageUrl: Missing IMAGE_BASE or imageId', { IMAGE_BASE, imageId });
    return null;
  }

  // Remove any trailing slash
  const base = IMAGE_BASE.replace(/\/$/, '');
  return `${base}/framed/${size}/${imageId}.jpg`;
}
