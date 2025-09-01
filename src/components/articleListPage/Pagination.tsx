import { memo } from "react"
import { useContrast } from "../../hooks/useContrast"

interface PaginationProps {
  page: number
  perPage: number
  totalItems: number
  onChange: (nextPage: number) => void
  showNumbers?: boolean
  siblingCount?: number
}

export default memo(function Pagination({
  page,
  perPage,
  totalItems,
  onChange,
  showNumbers = true,
  siblingCount = 1,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage))
  const { styles } = useContrast()

  const go = (p: number) => onChange(Math.min(totalPages, Math.max(1, p)))

  const makeRange = () => {
    if (!showNumbers) return []
    const range: (number | "…")[] = []
    const start = Math.max(1, page - siblingCount)
    const end = Math.min(totalPages, page + siblingCount)

    if (start > 1) {
      range.push(1)
      if (start > 2) range.push("…")
    }
    for (let i = start; i <= end; i++) range.push(i)
    if (end < totalPages) {
      if (end < totalPages - 1) range.push("…")
      range.push(totalPages)
    }
    return range
  }

  const parts = makeRange()

  const baseBtn =
    "h-9 px-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:cursor-pointer transition-transform active:scale-[0.98]"

  return (
    <nav className="mt-8 mb-12" aria-label="Lapu navigācija">
      <div className="flex justify-center">
        <div
          className="inline-flex items-center gap-1 rounded-xl border px-2 py-1 shadow-sm"
          style={{
            backgroundColor: styles.bg,
            borderColor: `${styles.text}22`,
          }}
        >
          {/* Prev */}
          <button
            onClick={() => go(page - 1)}
            disabled={page <= 1}
            className={baseBtn}
            style={{ backgroundColor: styles.bg2, color: styles.text }}
            aria-label="Iepriekšējā lapa"
          >
            ←
          </button>

          {/* Numbers (hidden on very small screens) */}
          <div className="hidden sm:flex items-center gap-1 mx-1">
            {showNumbers &&
              parts.map((p, i) =>
                p === "…" ? (
                  <span key={`dots-${i}`} className="px-2 select-none" style={{ color: styles.info }}>
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    onClick={() => go(p)}
                    aria-current={p === page ? "page" : undefined}
                    className={baseBtn}
                    style={{
                      backgroundColor: p === page ? styles.element : styles.bg2,
                      color: p === page ? styles.buttonText : styles.text,
                    }}
                  >
                    {p}
                  </button>
                )
              )}
          </div>

          {/* Compact page indicator for mobile */}
          <span className="sm:hidden px-2 text-sm" style={{ color: styles.info }}>
            {page} / {totalPages}
          </span>

          {/* Next */}
          <button
            onClick={() => go(page + 1)}
            disabled={page >= totalPages}
            className={baseBtn}
            style={{ backgroundColor: styles.bg2, color: styles.text }}
            aria-label="Nākamā lapa"
          >
            →
          </button>
        </div>
      </div>
    </nav>
  )
})
