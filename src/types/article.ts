// Shared article types used across pages

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface ArticleListItem {
  title: string;
  slug: string;
  published_from?: string; // dd.mm.yyyy or ISO depending on backend
  date?: string;
  summary?: string;
  coverImageUrl?: string | null;
  image?: string | null; // raw id/uuid if your helper builds URLs
  categories?: Category[];
}

export type ApiMeta = {
  current_page: number;
  last_page: number;
  total: number;
  per_page: number;
};

// Backend sometimes returns { data: T[], meta } and sometimes T[]
export type ApiPage<T> = { data: T[]; meta?: ApiMeta } | T[];
