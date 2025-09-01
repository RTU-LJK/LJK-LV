import { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useContrast } from "../../hooks/useContrast";
import { extractGallery, getGalleryImageUrl } from "../../utils/articleMedia";

export default function GalleryStrip({
  images,          // raw "images" from API (array/object/string)
  titleForAlt = "Galerijas attēls",
  visible = 5,
  thumb = { w: 140, h: 88 },
}: {
  images: unknown;
  titleForAlt?: string;
  visible?: number;
  thumb?: { w: number; h: number };
}) {
  const { styles } = useContrast();
  const borderSubtle = `${styles.text}33`;

  const gallery = useMemo(() => extractGallery(images), [images]);
  if (gallery.length === 0) return null;

  // Window of N thumbnails (desktop)
  const VISIBLE = Math.max(1, visible);
  const [start, setStart] = useState(0);
  useEffect(() => setStart(0), [gallery.length]);

  const end = Math.min(start + VISIBLE, gallery.length);
  const slice = gallery.slice(start, end);
  const hiddenCount = Math.max(0, gallery.length - end);
  const canLeft = start > 0;
  const canRight = end < gallery.length;

  const pageLeft = () => setStart((s) => Math.max(0, s - VISIBLE));
  const pageRight = () => setStart((s) => Math.min(Math.max(0, gallery.length - VISIBLE), s + VISIBLE));

  // Lightbox
  const [lb, setLb] = useState<number | null>(null);
  const hasLb = lb !== null;
  const closeLb = () => setLb(null);

  const prevLb = useCallback(() => {
    if (lb === null) return;
    setLb((i) => ((i ?? 0) - 1 + gallery.length) % gallery.length);
  }, [lb, gallery.length]);

  const nextLb = useCallback(() => {
    if (lb === null) return;
    setLb((i) => ((i ?? 0) + 1) % gallery.length);
  }, [lb, gallery.length]);

  useEffect(() => {
    if (!hasLb) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") prevLb();
      if (e.key === "ArrowRight") nextLb();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hasLb, prevLb, nextLb]);

  useEffect(() => {
    if (lb === null) return;
    const preload = (idx: number) => {
      const url = getGalleryImageUrl(gallery[idx].image);
      const img = new Image();
      img.decoding = "async";
      img.src = url;
    };
    preload(lb);
    preload((lb + 1) % gallery.length);
    preload((lb - 1 + gallery.length) % gallery.length);
  }, [lb, gallery]);

  // --- Reusable Chevron Button component (local) ---
  function ChevronBtn({
    onPress,
    ariaLabel,
    className = "",
    disabled = false,
    size = "md",
    children,
  }: {
    onPress: () => void;
    ariaLabel: string;
    className?: string;
    disabled?: boolean;
    size?: "sm" | "md" | "lg";
    children: React.ReactNode;
  }) {
    const sizeCls = size === "sm" ? "w-8 h-8 p-1.5" : size === "lg" ? "w-12 h-12 p-3" : "w-10 h-10 p-2";
    const handleMouseDown = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (disabled) return;
      onPress();
    };
    return (
      <button
        type="button"
        disabled={disabled}
        onMouseDown={handleMouseDown}
        className={`flex items-center justify-center rounded-full hover:opacity-80 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizeCls} ${className}`}
        style={{ background: styles.element, color: styles.buttonText, border: `1px solid ${borderSubtle}` }}
        aria-label={ariaLabel}
      >
        {children}
      </button>
    );
  }

  // --- Swipe handling for lightbox ---
  const ptrStart = useRef<{ x: number; y: number } | null>(null);
  const THRESH = 48; // px

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch") return; // only treat touch as swipe
    ptrStart.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch" || !ptrStart.current) return;
    const dx = e.clientX - ptrStart.current.x;
    const dy = e.clientY - ptrStart.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
      // horizontal intent: prevent scroll-jank
      e.preventDefault();
    }
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch" || !ptrStart.current) return;
    const dx = e.clientX - ptrStart.current.x;
    const dy = e.clientY - ptrStart.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > THRESH) {
      if (dx < 0) nextLb(); else prevLb();
    }
    ptrStart.current = null;
  };

  return (
    <>
      {/* MOBILE: full, swipeable/scrollable row; no arrow buttons */}
      <div className="xl:hidden mb-6" role="region" aria-label="Galerija">
        <div
          className="flex gap-2 overflow-x-auto px-2 no-scrollbar"
          style={{
            WebkitOverflowScrolling: "touch",
            scrollSnapType: "x mandatory",
            touchAction: "pan-x",
            overscrollBehaviorX: "contain",
            padding: "6px 8px",
          }}
        >
          {gallery.map((img, idx) => {
            const url = getGalleryImageUrl(img.image);
            return (
              <button
                key={`${img.image}-${idx}`}
                type="button"
                onClick={() => setLb(idx)}
                className="group snap-start shrink-0 relative rounded overflow-hidden shadow hover:opacity-90"
                style={{
                  border: `1px solid ${borderSubtle}`,
                  background: styles.bg2,
                  width: thumb.w,
                  height: thumb.h,
                }}
                title={img.description || `${titleForAlt} ${idx + 1}`}
                aria-label={`Atvērt attēlu ${idx + 1}`}
              >
                <img
                  src={url}
                  alt={img.description || `${titleForAlt} ${idx + 1}`}
                  width={thumb.w}
                  height={thumb.h}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 group-active:scale-[0.98]"
                  style={{ display: "block" }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* DESKTOP: paginated window with smaller arrow buttons */}
      <div className="relative mb-6 hidden xl:block">
        <ChevronBtn
          onPress={pageLeft}
          ariaLabel="Ritināt pa kreisi"
          size="sm"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10"
          disabled={!canLeft}
        >
          <ChevronLeft size={14} />
        </ChevronBtn>

        <ChevronBtn
          onPress={pageRight}
          ariaLabel="Ritināt pa labi"
          size="sm"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10"
          disabled={!canRight}
        >
          <ChevronRight size={14} />
        </ChevronBtn>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: "6px 44px",
            flexWrap: "nowrap",
          }}
        >
          {slice.map((img, idx) => {
            const absoluteIdx = start + idx;
            const url = getGalleryImageUrl(img.image);
            const isLast = idx === slice.length - 1;
            return (
              <button
                key={`${img.image}-${absoluteIdx}`}
                type="button"
                onClick={() => setLb(absoluteIdx)}
                className="group relative rounded overflow-hidden shadow hover:cursor-pointer"
                style={{
                  border: `1px solid ${borderSubtle}`,
                  background: styles.bg2,
                  width: thumb.w,
                  height: thumb.h,
                  flex: "0 0 auto",
                }}
                title={img.description || `${titleForAlt} ${absoluteIdx + 1}`}
                aria-label={`Atvērt attēlu ${absoluteIdx + 1}`}
              >
                <img
                  src={url}
                  alt={img.description || `${titleForAlt} ${absoluteIdx + 1}`}
                  width={thumb.w}
                  height={thumb.h}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-[1.04]"
                  style={{ display: "block" }}
                />
                {isLast && hiddenCount > 0 && (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: "rgba(0,0,0,0.45)", color: "#fff", fontWeight: 700, fontSize: 18 }}
                  >
                    +{hiddenCount}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {hasLb && (
        <div
          className="fixed inset-0 z-[1000] grid place-items-center p-3 md:p-6"
          style={{ background: "rgba(0,0,0,0.8)" }}
          onMouseDown={closeLb}
          aria-modal="true"
          role="dialog"
        >
          {/* Close on top-right */}
          <ChevronBtn onPress={closeLb} ariaLabel="Aizvērt" className="absolute top-4 md:top-6 right-4 md:right-6">
            <X />
          </ChevronBtn>

          {/* Content column */}
          <div
            className="pointer-events-auto w-full max-w-[92vw] md:max-w-[min(92vw,1200px)] pb-20 md:pb-0"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-center"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
            >
              <img
                src={getGalleryImageUrl(gallery[lb!].image)}
                alt={gallery[lb!].description || `${titleForAlt} ${lb! + 1}`}
                className="block w-auto h-auto max-w-full max-h-[86dvh] object-contain mx-auto"
                loading="eager"
                decoding="async"
              />
            </div>

            {gallery[lb!].description && (
              <div className="mt-3 text-center text-sm" style={{ color: "#f0f0f0" }}>
                {gallery[lb!].description}
              </div>
            )}
          </div>

          {/* Mobile arrows: fixed position (static relative to viewport) */}
          <div
            className="md:hidden fixed left-1/2 -translate-x-1/2 flex gap-6"
            style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 64px)" }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <ChevronBtn onPress={prevLb} ariaLabel="Iepriekšējais attēls">
              <ChevronLeft />
            </ChevronBtn>
            <ChevronBtn onPress={nextLb} ariaLabel="Nākamais attēls">
              <ChevronRight />
            </ChevronBtn>
          </div>

          {/* Keep side arrows for desktop */}
          <div className="hidden md:block">
            <ChevronBtn onPress={prevLb} ariaLabel="Iepriekšējais attēls" className="absolute left-4 top-1/2 -translate-y-1/2">
              <ChevronLeft />
            </ChevronBtn>
            <ChevronBtn onPress={nextLb} ariaLabel="Nākamais attēls" className="absolute right-4 top-1/2 -translate-y-1/2">
              <ChevronRight />
            </ChevronBtn>
          </div>
        </div>
      )}
    </>
  );
}
