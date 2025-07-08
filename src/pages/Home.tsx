import { useEffect, useState } from 'react';
import Imagestrip from '../components/ImageStrip';
import { getArticleImageUrl } from '../utils/getArticleImageUrl';
import Aktualitates from '../components/Aktualitates';
import Programmas from '../components/Programmas';
import AktualitatesText from '../components/AktualitatesText';
import Vertibas from '../components/Vertibas';
import Partneri from '../components/Partneri';

export default function Home() {
  const [slides, setSlides] = useState<{ title: string; slug: string; image: string; }[]>([]);
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(`${API_URL}/frontend-articles`)
      .then(res => res.json())
      .then(response => {
        const highlighted = (response.data as any[])
          .filter(a => a.highlighted === 1);
        const slidesData = highlighted
          .map(item => {
            // atlasām pirmo bildi (2400px) no images[] vai image
            let imgUrl: string | null = null;
            if (Array.isArray(item.images) && item.images.length) {
              imgUrl = getArticleImageUrl(item.images[0], "2400");
            } else if (typeof item.image === "string") {
              imgUrl = getArticleImageUrl(item.image, "2400");
            }
            return imgUrl
              ? { title: item.title ?? "", slug: item.slug ?? "", image: imgUrl }
              : null;
          })
          .filter((s): s is { title: string; slug: string; image: string; } => !!s);
        setSlides(slidesData);
      })
      .catch(err => console.error(err));
  }, [API_URL]);

  return (
    <>
      {slides.length > 0 && <Imagestrip items={slides} />}
      <Aktualitates />
      <AktualitatesText />
      <Programmas />
      <Vertibas />
      <Partneri />
    </>
  );
}

