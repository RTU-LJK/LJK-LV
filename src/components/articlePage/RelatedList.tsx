// src/components/articles/RelatedList.tsx
import { Link } from 'react-router-dom';
import { useContrast } from '../../hooks/useContrast';

export interface RelatedItem {
  id: number | string;
  title: string;
  image?: unknown;
  published_from?: string | null;
  slug?: string;
}

interface Props {
  title?: string;
  items: RelatedItem[];
  /** Current page (1-based) */
  page: number;
  /** Total number of pages */
  totalPages: number;
  /** Handlers for pager */
  onPrev: () => void;
  onNext: () => void;
  /** Build href for an item (kept outside so routing rules stay in page) */
  toHref: (item: RelatedItem) => string;
  /** Build thumbnail url for an item (kept outside so image rules stay in page) */
  getThumbUrl: (item: RelatedItem) => string | null;
  /** Format a date string */
  formatDate: (val?: string | null) => string;
  /** Theme styles (from useContrast) */
  /** Subtle border color computed by caller */
  borderSubtle: string;
}

export default function RelatedList({
  title,
  items,
  page,
  totalPages,
  onPrev,
  onNext,
  toHref,
  getThumbUrl,
  formatDate,
  borderSubtle,
}: Props) {
  const canPrev = page > 1;
  const canNext = page < totalPages;
    const { styles } = useContrast();
  return (
    <aside>
      {title && (
        <h3 className="font-bold" style={{ marginTop: 0, marginBottom: 12, color: styles.text }}>
          {title}
        </h3>
      )}

      {items.length === 0 ? (
        <p style={{ color: styles.text }}>Nav saistītu rakstu.</p>
      ) : (
        <>
          <ul className="related-list" style={{ display: 'grid', gap: 8 }}>
            {items.map((a) => {
              const thumb = getThumbUrl(a);
              const date = formatDate(a.published_from);
              const href = toHref(a);
              return (
                <li key={a.id} style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  <Link
                    to={href}
                    className="related-item"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '96px 1fr',
                      gap: 12,
                      alignItems: 'center',
                      background: styles.bg2,
                      border: `1px solid ${borderSubtle}`,
                      borderRadius: 8,
                      padding: 8,
                      textDecoration: 'none',
                      color: styles.text,
                      cursor: 'pointer',
                    }}
                  >
                    <div className="thumb-wrap" style={{ width: 96, height: 72, overflow: 'hidden', borderRadius: 6 }}>
                      {thumb ? (
                        <img
                          className="thumb-img"
                          src={thumb}
                          alt={a.title}
                          loading="lazy"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                      ) : null}
                    </div>

                    <div style={{ overflow: 'hidden' }}>
                      <div className="related-title" title={a.title} style={{ whiteSpace: 'normal', overflowWrap: 'anywhere' }}>
                        {a.title}
                      </div>
                      {date && <div style={{ fontSize: 12, opacity: 0.75 }}>{date}</div>}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            style={{
              display: 'flex',
              gap: 12,
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 12,
            }}
          >
            <button
              type="button"
              onClick={onPrev}
              disabled={!canPrev}
              className="px-3 py-2 rounded border hover:scale-102 disabled:hover:scale-100 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                color: styles.buttonText,
                borderColor: borderSubtle,
                background: styles.element,
                cursor: canPrev ? 'pointer' : 'not-allowed',
              }}
              aria-label="Iepriekšējā lapa"
            >
              ← Iepriekšējā
            </button>

            <div style={{ color: styles.text, opacity: 0.85 }}>
              {page} / {totalPages}
            </div>

            <button
              type="button"
              onClick={onNext}
              disabled={!canNext}
              className="px-3 py-2 rounded border hover:scale-102 disabled:hover:scale-100 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                color: styles.buttonText,
                borderColor: borderSubtle,
                background: styles.element,
                cursor: canNext ? 'pointer' : 'not-allowed',
              }}
              aria-label="Nākamā lapa"
            >
              Nākamā →
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
