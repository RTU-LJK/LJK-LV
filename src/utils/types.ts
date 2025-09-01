export interface Category {
  id: number;
  name: string;
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  content: string;
  image: string | null;
  page_id: number | null;
  highlighted: boolean;
  published_from: string | null; // ISO string from API
  categories: Category[];        // from your /frontend-articles endpoint
}
