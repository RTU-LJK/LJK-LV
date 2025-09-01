const PAGE_BASE_BY_ID: Record<number, string> = {
  1005: "/par-koledzu/aktualitates", // News (example)
  5: "/projekti",                 // Projects (example)
};
const DEFAULT_BASE = "/par-koledzu/aktualitates";

export function routeForArticle(page_id: number | null | undefined, slug: string): string {
  const base = page_id && PAGE_BASE_BY_ID[page_id] ? PAGE_BASE_BY_ID[page_id] : DEFAULT_BASE;
  return `${base}/${slug}`;
}
