// src/pages/Home.tsx
import Imagestrip from '../components/ImageStrip';
import { getArticleImageUrl } from '../utils/getArticleImageUrl';
import Aktualitates from '../components/Aktualitates';
import Programmas from '../components/Programmas';
import AktualitatesText from '../components/AktualitatesText';
import Vertibas from '../components/Vertibas';
import Partneri from '../components/Partneri';
import { useApi } from '../hooks/useApi';

interface Slide {
  title: string;
  slug: string;
  image: string;
}

type ArticleListItem = {
  title?: string;
  slug?: string;
  highlighted?: number | boolean;
  images?: string[];
  image?: string;
};

export default function Home() {
  const { data: slides = [] } = useApi<{ data?: ArticleListItem[] }, Slide[]>(
    ['articles', 'highlighted-slides'],
    `/frontend-articles?fields=title,slug,image,images,highlighted`,
    {
      select: (json): Slide[] => {
        const list = Array.isArray(json?.data) ? json!.data! : [];
        return list
          .filter(a => (a.highlighted === 1 || a.highlighted === true))
          .map((item): Slide | null => {
            const srcList = Array.isArray(item.images) && item.images.length
              ? item.images
              : item.image
              ? [item.image]
              : [];
            if (!srcList.length) return null;
            const url = getArticleImageUrl(srcList[0], '2400');
            if (!url) return null;
            return {
              title: item.title ?? '',
              slug: item.slug ?? '',
              image: url,
            };
          })
          .filter((s): s is Slide => !!s);
      },
      // Optional: tune cache/freshness for homepage hero
      staleTime: 60_000,
    }
  );

  return (
    <>
      <Imagestrip items={slides} />

      <Aktualitates />
      <AktualitatesText />
      <Programmas />
      <Vertibas />
      <Partneri />
    </>
  );
}
