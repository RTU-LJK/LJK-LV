// src/pages/ArticlePage.tsx
import { useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import type { Article as ApiArticle, Category } from '../api/frontendArticles';
import { getArticleImageUrl } from '../utils/getArticleImageUrl';
import { useContrast } from '../hooks/useContrast';
import StickyHeader from '../components/global/StickyHeader';
import { useFrontendArticles } from '../queries/frontendArticles';

import Hero from '../components/articlePage/Hero';
import Meta from '../components/articlePage/Meta';
import GalleryStrip from '../components/articlePage/GalleryStrip';
import RelatedList from '../components/articlePage/RelatedList';

// If your Article type doesn't (yet) include 'banners', extend it locally here:
type ArticleWithBanners = ApiArticle & {
  /** Raw banners from API: '["1008"]' | [1008] | ["1008"] | "1008" | 1008 | null */
  banners?: unknown;
};

// Keep using your existing component path/name:
import ArticleBanners from '../components/articlePage/ArticleBanner';

const LV_LOCALE = 'lv-LV';
const RELATED_BASE = '/par-koledzu/aktualitates';

function formatDate(val?: string | null) {
  if (!val) return '';
  const t = Date.parse(val);
  if (Number.isNaN(t)) return '';
  return new Intl.DateTimeFormat(LV_LOCALE, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(t));
}

function withAlpha(color: string, alphaHex: string = '33', alphaFloat = 0.2): string {
  if (!color) return color;
  const hex6 = /^#([0-9a-f]{6})$/i;
  const hex3 = /^#([0-9a-f]{3})$/i;
  const rgb = /^rgb\(\s*([0-9.\s%,]+)\s*\)$/i;
  const rgba = /^rgba\(/i;
  if (hex6.test(color)) return `${color}${alphaHex}`;
  if (hex3.test(color)) {
    const [, h] = color.match(hex3)!;
    return `#${h[0]}${h[0]}${h[1]}${h[1]}${h[2]}${h[2]}${alphaHex}`;
  }
  if (rgb.test(color)) return `rgba(${(color.match(rgb)![1])}, ${alphaFloat})`;
  if (rgba.test(color)) return color;
  return color;
}

export default function ArticlePage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { styles } = useContrast();

  // Your hook currently returns { data, isLoading, error } – keep as-is
  const { data: articles, isLoading, error } = useFrontendArticles({});

  // Pick the current article by slug (fallback to the first article)
  const current: ArticleWithBanners | undefined = useMemo(() => {
    if (!articles || articles.length === 0) return undefined;
    return slug
      ? (articles as ArticleWithBanners[]).find((a) => a.slug === slug) ?? (articles as ArticleWithBanners[])[0]
      : (articles as ArticleWithBanners[])[0];
  }, [articles, slug]);

  const mainCategory: Category | undefined = current?.categories?.[0];

  // Build related list from the same main category
  const relatedAll: ApiArticle[] = useMemo(() => {
    if (!articles || !current || !mainCategory) return [];
    const list = articles as ApiArticle[];
    const catId = mainCategory.id;
    const toTs = (v?: string | null) => {
      const t = v ? Date.parse(v) : NaN;
      return Number.isNaN(t) ? 0 : t;
    };
    return list
      .filter((a) => a.id !== current.id && a.categories?.some((c) => c.id === catId))
      .sort((a, b) => toTs(b.published_from) - toTs(a.published_from));
  }, [articles, current, mainCategory]);

  // Pagination for related
  const PAGE_SIZE = 8;
  const rawPage = Number.parseInt(searchParams.get('page') ?? '1', 10);
  const totalPages = Math.max(1, Math.ceil(relatedAll.length / PAGE_SIZE));
  const page = Number.isFinite(rawPage) && rawPage >= 1 && rawPage <= totalPages ? rawPage : 1;

  const start = (page - 1) * PAGE_SIZE;
  const related = relatedAll.slice(start, start + PAGE_SIZE);

  const goToPage = (p: number) => {
    const clamped = Math.min(Math.max(1, p), totalPages);
    const next = new URLSearchParams(searchParams);
    next.set('page', String(clamped));
    setSearchParams(next, { replace: true });
  };

  if (error) {
    return (
      <div style={{ padding: 24 }}>
        <h1>Articles</h1>
        <p style={{ color: 'crimson', whiteSpace: 'pre-wrap' }}>{(error as Error).message}</p>
      </div>
    );
  }

  if (isLoading || !articles || !current) {
    return <div style={{ backgroundColor: styles.bg, padding: 24, minHeight: '100vh' }} />;
  }

  const heroUrl = getArticleImageUrl(current.image, 1200);
  const when = formatDate(current.published_from);
  const borderSubtle = withAlpha(styles.text, '33', 0.2);

  return (
    <>
      <StickyHeader>Aktualitātes</StickyHeader>

      <div className="px-6 py-6 max-w-[1200px] mx-auto">
        <h1
          className="font-bold text-2xl"
          style={{ margin: '0 0 16px 0', color: styles.text, whiteSpace: 'normal', overflowWrap: 'anywhere' }}
        >
          {current.title}
        </h1>

        {/* Responsive layout: 1 column on mobile, 2 columns on xl+ */}
        <div className="grid grid-cols-1 gap-6 xl:[grid-template-columns:minmax(0,1fr)_320px]">
          {/* Left: article body */}
          <div>
            <Hero src={heroUrl} alt={current.title} />
            <Meta dateText={when} categoryName={mainCategory?.name} />
            <GalleryStrip key={current.id} images={current.images as unknown} />

            {/* Reusable banners component — old banner logic removed */}
            <ArticleBanners articleBanners={current.banners}/>

            <article
              style={{ lineHeight: 1.8, color: styles.text }}
              dangerouslySetInnerHTML={{ __html: current.content ?? '' }}
            />

            {/* Related list appears AFTER content on mobile because grid collapses to 1 column */}
            <div className="mt-6 xl:hidden">
              <RelatedList
                title={mainCategory ? `Vairāk sadaļā “${mainCategory.name}”` : 'Vairāk rakstu'}
                items={related}
                page={page}
                totalPages={totalPages}
                onPrev={() => goToPage(page - 1)}
                onNext={() => goToPage(page + 1)}
                toHref={(a) => `${RELATED_BASE}/${a.slug}?page=${page}`}
                getThumbUrl={(a) => getArticleImageUrl(a.image as any, 400)}
                formatDate={formatDate}
                borderSubtle={borderSubtle}
              />
            </div>
          </div>

          {/* Right: related (visible on desktop only) */}
          <aside className="hidden xl:block">
            <RelatedList
              title={mainCategory ? `Vairāk sadaļā “${mainCategory.name}”` : 'Vairāk rakstu'}
              items={related}
              page={page}
              totalPages={totalPages}
              onPrev={() => goToPage(page - 1)}
              onNext={() => goToPage(page + 1)}
              toHref={(a) => `${RELATED_BASE}/${a.slug}?page=${page}`}
              getThumbUrl={(a) => getArticleImageUrl(a.image as any, 400)}
              formatDate={formatDate}
              borderSubtle={borderSubtle}
            />
          </aside>
        </div>
      </div>
    </>
  );
}
