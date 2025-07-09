// src/components/PageSkeleton.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CONTRAST_THEME } from "../theme/contrastTheme";

interface FrontendPage {
  slug: string;
  title: string;
  content: string;
}

export default function PageSkeleton() {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<FrontendPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // contrast theme hookup
  const [contrast, setContrast] = useState(
    document.documentElement.getAttribute("data-contrast") || "default"
  );
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setContrast(
        document.documentElement.getAttribute("data-contrast") || "default"
      )
    );
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-contrast"],
    });
    return () => obs.disconnect();
  }, []);
  const styles = CONTRAST_THEME[contrast] || CONTRAST_THEME.default;

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetch(`${import.meta.env.VITE_API_URL}/frontend-pages/${encodeURIComponent(slug)}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json: any) => {
        const data = json.data ?? json;
        setPage({ slug: data.slug, title: data.title, content: data.content });
        setError(null);
      })
      .catch((err) => {
        console.error(err);
        setError("Lapa neatrasta.");
        setPage(null);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <div style={{ padding: 24, color: styles.text }}>Ielādējas…</div>;
  }
  if (error || !page) {
    return (
      <div style={{ padding: 24, color: styles.text }}>
        <h1>Kļūda</h1>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <>
      {/* sticky title bar for pages */}
      <div
        style={{
          position: "sticky",
          top: "64px",
          left: 0,
          right: 0,
          zIndex: 1000,
          backgroundColor: styles.highlight,
        }}
      >
        <div
          className="max-w-[800px] mx-auto py-2 text-left font-bold text-lg"
          style={{ color: styles.buttonText }}
        >
          {page.title}
        </div>
      </div>

      <section style={{ background: styles.bg, color: styles.text }}>
        <div className="py-8 max-w-[800px] mx-auto">

          <article
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        </div>
      </section>
    </>
  );
}
