// src/components/articles/Meta.tsx
import { useContrast } from "../../hooks/useContrast";

export default function Meta({
  dateText,
  categoryName,
}: {
  dateText?: string;
  categoryName?: string;
}) {
  const { styles } = useContrast();
  const borderSubtle = `${styles.text}33`;

  return (
    <div
      className="meta-row flex flex-wrap items-center gap-2 md:gap-3 pb-3 pt-1"
      style={{ color: styles.text }}
    >
      {dateText && (
        <span
          className="leading-tight text-[11px] sm:text-xs md:text-sm"
          style={{ opacity: 0.8 }}
        >
          {dateText}
        </span>
      )}

      {categoryName && (
        <span
          className="tag-pill rounded-full border"
          style={{
            background: styles.element,
            color: styles.buttonText,
            borderColor: borderSubtle,
            padding: "6px 10px",
          }}
          title={categoryName}
        >
          <span className="leading-tight text-[11px] sm:text-xs md:text-sm">{categoryName}</span>
        </span>
      )}
    </div>
  );
}
