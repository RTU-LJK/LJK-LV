// src/pages/Home.tsx
import { useEffect, useState } from 'react';
import Imagestrip from '../components/ImageStrip';
import { getArticleImageUrl } from '../utils/getArticleImageUrl';
import Aktualitates from '../components/Aktualitates';
import Programmas from '../components/Programmas';
import AktualitatesText from '../components/AktualitatesText';
import Vertibas from '../components/Vertibas';
import Partneri from '../components/Partneri';

interface Slide {
  title: string;
  slug: string;
  image: string;
}

export default function Home() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/frontend-articles`)
      .then(res => res.json())
      .then(response => {
        const highlighted = (response.data as any[]).filter(a => a.highlighted === 1);
        const slidesData: Slide[] = highlighted
          .map(item => {
            let imgUrl: string | null = null;
            if (Array.isArray(item.images) && item.images.length) {
              imgUrl = getArticleImageUrl(item.images[0], "2400");
            } else if (typeof item.image === "string") {
              imgUrl = getArticleImageUrl(item.image, "2400");
            }
            return imgUrl
              ? { title: item.title ?? '', slug: item.slug ?? '', image: imgUrl }
              : null;
          })
          .filter((s): s is Slide => !!s);

        setSlides(slidesData);
      })
      .catch(err => console.error(err));
  }, [API_URL]);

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
