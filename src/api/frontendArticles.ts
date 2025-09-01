// src/api/frontendArticles.ts
import { fetchJSON } from "../lib/api";

export type Category = { id: number; name: string; slug?: string };

export type Article = {
  id: number;
  slug: string;
  title: string;
  content?: string;
  image: string | null;
  images?: Record<string, {             
    image: string;
    description: string;
  video?: Array<{ link: string; description?: string }>;
  }>;
  page_id?: number | null;
  highlighted: boolean;
  published_from: string | null; // ISO (YYYY-MM-DD or full ISO) or null
  categories: Category[];
};

/**
 * Uses your existing endpoint: /frontend-articles
 * Added optional params: `date` (YYYY-MM-DD), `from`, `to`
 * If backend ignores them, we'll filter client-side where needed.
 */
export async function listFrontendArticles(params?: {
  highlighted?: 0 | 1;
  limit?: number;
  page?: number;
  category_id?: number;
  exclude_slug?: string;
  date?: string;     // show articles published on a specific date
  from?: string;     // date range start (YYYY-MM-DD)
  to?: string;       // date range end   (YYYY-MM-DD)
}) {
  const qs = new URLSearchParams();
  if (params?.highlighted != null) qs.set("highlighted", String(params.highlighted));
  if (params?.limit != null)       qs.set("limit", String(params.limit));
  if (params?.page != null)        qs.set("page", String(params.page));
  if (params?.category_id != null) qs.set("category_id", String(params.category_id));
  if (params?.exclude_slug)        qs.set("exclude_slug", params.exclude_slug);
  if (params?.date)                qs.set("date", params.date);
  if (params?.from)                qs.set("from", params.from);
  if (params?.to)                  qs.set("to", params.to);

  const path = qs.toString() ? `/frontend-articles?${qs}` : `/frontend-articles`;
  return fetchJSON<Article[]>(path);
}
