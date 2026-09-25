import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// ── PDF worker ────────────────────────────────────────────────────────────────
// Guard against double-initialisation if AchievementModal also sets this.
if (!pdfjs.GlobalWorkerOptions.workerSrc) {
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
  ).toString();
}

/* ── Asset resolver ─────────────────────────────────────────────────────── */

const achAssetGlob = import.meta.glob<string>(
  [
    "../assets/achievements/*.{pdf,PDF,png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP}",
    "../assets/certificates/*.{pdf,PDF,png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP}"
  ],
  { eager: true, query: "?url", import: "default" }
);

export type AchAssetType = "pdf" | "image";
export interface AchAsset {
  filename: string;
  url: string;
  type: AchAssetType;
}

export function resolveAchievementAsset(filename: string): AchAsset | null {
  if (!filename) return null;
  const basename = filename.split("/").pop()!;
  
  // Try both directories
  let url = achAssetGlob[`../assets/achievements/${basename}`];
  if (!url) {
    url = achAssetGlob[`../assets/certificates/${basename}`];
  }
  
  if (!url) return null;
  
  const ext = basename.toLowerCase().split(".").pop() ?? "";
  const type: AchAssetType = ext === "pdf" ? "pdf" : "image";
  return { filename: basename, url, type };
}

/* ── PDF thumbnail (fit-page, no crop) ──────────────────────────────────── */

interface PdfThumbnailProps {
  url: string;
  containerWidth: number;
  containerHeight: number;
}

function PdfThumbnail({ url, containerWidth, containerHeight }: PdfThumbnailProps) {
  const [error, setError] = useState(false);
  const [pageSize, setPageSize] = useState<{ width: number; height: number } | null>(null);

  const scale =
    pageSize && containerWidth > 0 && containerHeight > 0
      ? Math.min(containerWidth / pageSize.width, containerHeight / pageSize.height)
      : null;

  if (error) {
    return (
      <div className="flex h-full w-full items-center justify-center text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
        PDF
      </div>
    );
  }

  return (
    <Document
      file={url}
      onLoadError={() => setError(true)}
      loading={
        <div className="flex h-full w-full items-center justify-center">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-foreground/10 border-t-primary" />
        </div>
      }
      className="flex h-full w-full items-center justify-center"
    >
      <Page
        pageNumber={1}
        scale={scale ?? 0.01}
        renderTextLayer={false}
        renderAnnotationLayer={false}
        onLoadSuccess={(page: any) => {
          const vp = page.getViewport({ scale: 1 });
          setPageSize({ width: vp.width, height: vp.height });
        }}
        onLoadError={() => setError(true)}
        loading={null}
        className={`transition-opacity duration-300 ${scale ? "opacity-100" : "opacity-0"}`}
      />
    </Document>
  );
}

/* ── Single collage tile ─────────────────────────────────────────────────── */

interface CollageTileProps {
  asset: AchAsset;
  alt: string;
  isCertificate?: boolean;
  className?: string;
}

function CollageTile({ asset, alt, isCertificate = false, className = "" }: CollageTileProps) {
  const [imgError, setImgError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ width: 0, height: 0 });

  // Only attach ResizeObserver for PDFs (they need container dimensions)
  useEffect(() => {
    if (asset.type !== "pdf" || !containerRef.current) return;
    const obs = new ResizeObserver((entries) => {
      if (entries[0]) {
        setDims({
          width: entries[0].contentRect.width,
          height: entries[0].contentRect.height,
        });
      }
    });
    obs.observe(containerRef.current);
    const r = containerRef.current.getBoundingClientRect();
    setDims({ width: r.width, height: r.height });
    return () => obs.disconnect();
  }, [asset.type]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-card/40 ${className}`}>
      {asset.type === "pdf" ? (
        /* PDF first-page: entire page visible (contain) */
        <div className="pointer-events-none flex h-full w-full items-center justify-center bg-white/5 p-1.5">
          {dims.width > 0 && (
            <PdfThumbnail
              url={asset.url}
              containerWidth={dims.width - 12}
              containerHeight={dims.height - 12}
            />
          )}
        </div>
      ) : imgError ? (
        <div className="flex h-full w-full items-center justify-center text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
          IMG
        </div>
      ) : (
        <img
          src={asset.url}
          alt={alt}
          onError={() => setImgError(true)}
          /* Certificates use contain so the full document is visible; event photos use cover */
          className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
            isCertificate ? "object-contain p-1.5" : "object-cover"
          }`}
          loading="lazy"
        />
      )}

      {/* Hover gradient — only for event photos */}
      {!isCertificate && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      )}

      {/* Subtle CERTIFICATE label */}
      {isCertificate && (
        <div className="pointer-events-none absolute bottom-1.5 left-1.5 rounded bg-background/70 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.15em] text-primary/90 backdrop-blur-sm">
          Certificate
        </div>
      )}
    </div>
  );
}

/* ── Collage grid item list builder ─────────────────────────────────────── */

export interface CollageItem {
  asset: AchAsset;
  isCertificate: boolean;
  label: string;
}

function buildCollageItems(
  images: string[],
  certificates: string[],
  title: string
): CollageItem[] {
  const items: CollageItem[] = [];

  for (const f of images) {
    const asset = resolveAchievementAsset(f);
    if (asset) items.push({ asset, isCertificate: false, label: `${title} photo` });
  }
  for (const f of certificates) {
    const asset = resolveAchievementAsset(f);
    if (asset) items.push({ asset, isCertificate: true, label: `Certificate for ${title}` });
  }

  return items;
}

/* ── AchievementCollage (card-level) ────────────────────────────────────── */

export interface AchievementCollageProps {
  images?: string[];
  certificates?: string[];
  title: string;
  className?: string;
}

export function AchievementCollage({
  images = [],
  certificates = [],
  title,
  className = "",
}: AchievementCollageProps) {
  const allItems = buildCollageItems(images, certificates, title);
  if (allItems.length === 0) return null;

  const display = allItems.slice(0, 4);
  const extra = allItems.length > 4 ? allItems.length - 4 : 0;
  const count = display.length;

  const tile = (item: CollageItem, key: number) => (
    <CollageTile
      key={key}
      asset={item.asset}
      alt={item.label}
      isCertificate={item.isCertificate}
      className="h-full w-full"
    />
  );

  /* ── 1 tile ── */
  if (count === 1) {
    return (
      <div
        className={`relative aspect-[16/9] overflow-hidden rounded-2xl border border-foreground/10 ${className}`}
      >
        {tile(display[0], 0)}
      </div>
    );
  }

  /* ── 2 tiles ── */
  if (count === 2) {
    return (
      <div
        className={`grid h-52 grid-cols-2 gap-1.5 overflow-hidden rounded-2xl border border-foreground/10 ${className}`}
      >
        {display.map(tile)}
      </div>
    );
  }

  /* ── 3 tiles ── */
  if (count === 3) {
    return (
      <div
        className={`grid h-52 grid-cols-2 gap-1.5 overflow-hidden rounded-2xl border border-foreground/10 ${className}`}
      >
        {tile(display[0], 0)}
        <div className="grid grid-rows-2 gap-1.5">
          {tile(display[1], 1)}
          {tile(display[2], 2)}
        </div>
      </div>
    );
  }

  /* ── 4+ tiles ── */
  return (
    <div
      className={`grid h-52 grid-cols-2 gap-1.5 overflow-hidden rounded-2xl border border-foreground/10 ${className}`}
    >
      <div className="grid grid-rows-2 gap-1.5">
        {tile(display[0], 0)}
        {tile(display[1], 1)}
      </div>
      <div className="grid grid-rows-2 gap-1.5">
        {tile(display[2], 2)}
        <div className="relative">
          {tile(display[3], 3)}
          {extra > 0 && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-sm">
              <span className="font-serif text-2xl font-light text-foreground">+{extra}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── AchievementGallery (modal image gallery) ───────────────────────────── */

export function AchievementGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const resolved = images
    .map((f) => resolveAchievementAsset(f))
    .filter((a): a is AchAsset => a !== null && a.type === "image");

  if (resolved.length === 0) return null;

  const [active, setActive] = useState(0);

  return (
    <div className="space-y-3">
      {/* Main viewer */}
      <div
        className="relative overflow-hidden rounded-2xl border border-foreground/10 bg-card/30"
        style={{ height: "340px" }}
      >
        <img
          src={resolved[active].url}
          alt={`${title} ${active + 1}`}
          className="h-full w-full object-cover"
        />
        {resolved.length > 1 && (
          <>
            <button
              onClick={() =>
                setActive((p) => (p - 1 + resolved.length) % resolved.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background/70 text-foreground backdrop-blur transition hover:bg-background"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              onClick={() => setActive((p) => (p + 1) % resolved.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background/70 text-foreground backdrop-blur transition hover:bg-background"
              aria-label="Next image"
            >
              ›
            </button>
          </>
        )}
      </div>
      {/* Thumbnails */}
      {resolved.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {resolved.map((a, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition ${
                i === active
                  ? "border-primary"
                  : "border-foreground/10 opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={a.url}
                alt={`Thumb ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
