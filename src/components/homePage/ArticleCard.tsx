import { Link } from "react-router-dom";
import { useContrast } from "../../hooks/useContrast";
import { Calendar, Camera, Video } from "lucide-react";

type Props = {
  slug: string;
  title: string;
  image: string | null;
  category?: string | null;
  dateDisp?: string | null;
  hasGallery?: boolean;
  hasVideo?: boolean; // <-- new
};

export default function ArticleCard({ slug, title, image, category, dateDisp, hasGallery = false, hasVideo = false }: Props) {
  const { styles } = useContrast();

  const badgeBg = "#1B6250";
  const badgeFg = "#FFFFFF";

  return (
    <Link
      to={`/par-koledzu/aktualitates/${encodeURIComponent(slug)}`}
      style={{
        display: "flex",
        flexDirection: "column",
        textDecoration: "none",
        background: styles.bg,
        color: styles.text,
        border: `1px solid ${styles.buttonBorder}`,
        borderRadius: 6,
        overflow: "hidden",
        transition: "transform 150ms ease, box-shadow 150ms ease",
        minHeight: 400,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.transform = "none";
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
      }}
    >
      <div style={{ position: "relative", width: "100%", height: 170, overflow: "hidden" }}>
        {image ? (
          <>
            <img
              src={image}
              alt={title}
              loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            {/* bottom waves unchanged... */}
            <svg viewBox="0 0 500 120" preserveAspectRatio="none" style={{ position: "absolute", bottom: -16, left: 0, width: "100%", height: 40, pointerEvents: "none" }}>
              <path d="M0 50 C 120 90 240 20 360 50 C 420 65 460 70 500 55 L500 120 L0 120 Z" fill={styles.bg} />
            </svg>
            <svg viewBox="0 0 500 120" preserveAspectRatio="none" style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 35, pointerEvents: "none", opacity: 0.5 }}>
              <path d="M0 50 C 110 80 220 30 330 55 C 400 70 450 75 500 60 L500 120 L0 120 Z" fill={styles.bg} />
            </svg>
          </>
        ) : (
          <div style={{ width: "100%", height: "100%", background: styles.bg2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, opacity: 0.8 }}>
            Attēls nav pievienots
          </div>
        )}

        {(hasGallery || hasVideo) && (
          <div className="absolute top-2 right-2 flex items-center gap-1" style={{ zIndex: 2 }}>
            {hasGallery && (
              <div className="rounded-full p-1.5 shadow" style={{ background: badgeBg, color: badgeFg, border: `1px solid ${badgeFg}20` }} title="Papildu attēlu galerija" aria-label="Papildu attēlu galerija">
                <Camera size={16} />
              </div>
            )}
            {hasVideo && (
              <div className="rounded-full p-1.5 shadow" style={{ background: badgeBg, color: badgeFg, border: `1px solid ${badgeFg}20` }} title="Video" aria-label="Video">
                <Video size={16} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Category pill */}
      <div className="mt-4" style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "flex-start", padding: "8px 12px 0 12px" }}>
        {category ? (
          <span
            title={category}
            style={{
              fontSize: 12,
              borderRadius: 999,
              padding: "3px 12px",
              background: styles.element,
              border: `1px solid ${styles.buttonBorder}`,
              color: styles.buttonText,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              maxWidth: "70%",
            } as React.CSSProperties}
          >
            {category}
          </span>
        ) : (
          <span />
        )}
      </div>

      {/* Title */}
      <div className="mb-2 mt-1" style={{ padding: "10px 12px 4px 12px" }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.35, margin: 0, color: styles.text, whiteSpace: "normal", overflowWrap: "anywhere" }}>
          {title}
        </h3>
      </div>

      {/* Date */}
      {dateDisp ? (
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, opacity: 0.8, padding: "0 12px 8px 12px" }}>
          <Calendar size={14} style={{ flexShrink: 0 }} />
          <span>{dateDisp}</span>
        </div>
      ) : null}

      <div style={{ flexGrow: 1 }} />
      <div style={{ display: "flex", justifyContent: "flex-end", padding: "0 12px 12px 12px" }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: styles.text, opacity: 0.85 }}>Lasīt vairāk »</span>
      </div>
    </Link>
  );
}
