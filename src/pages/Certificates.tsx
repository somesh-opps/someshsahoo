/**
 * Certificates page — image-style lightbox for every certificate.
 *
 * PDF certificates → react-pdf renders page 1 as canvas → same lightbox UI as images.
 * Image certificates → <img> → same lightbox UI.
 *
 * Adding a new certificate:
 *   1. Drop file into src/assets/certifications/
 *   2. Add one entry to src/data/certifications.json  (asset: "filename.ext")
 *   No React changes required.
 */

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Download,
  FileText,
  ImageOff,
  AlertTriangle,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import { certificates } from "../data/certificates";
import type { Certification } from "../data/index";
import { resolveCertificateAsset } from "@/lib/certificateAssets";
import type { CertAsset } from "@/lib/certificateAssets";
import { Button } from "@/components/ui/button";

// ── Configure PDF.js worker (pdfjs-dist v4) ──────────────────────────────────
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

// ─── Category filter list ─────────────────────────────────────────────────────

const ALL_CATEGORIES = [
  "All",
  ...Array.from(new Set(certificates.map((c) => c.category))).sort(),
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getCertAsset(cert: Certification): CertAsset | null {
  if (cert.asset) return resolveCertificateAsset(cert.asset);
  if (cert.pdf)   return resolveCertificateAsset(cert.pdf);
  if (cert.image) return resolveCertificateAsset(cert.image);
  return null;
}

// ─── PDF Resize-Fitted Renderer ───────────────────────────────────────────────
// Uses a ResizeObserver to measure the container and calculate the exact scale
// needed to fit the complete first page of the PDF perfectly without cropping.

function PdfFitPage({ 
  className = "",
  onLoadError,
}: { 
  className?: string;
  onLoadError?: (error: Error) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [pageOriginalSize, setPageOriginalSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      if (entries[0]) {
        const { width, height } = entries[0].contentRect;
        setDimensions({ width, height });
      }
    });
    observer.observe(containerRef.current);
    
    // Initial measurement
    const rect = containerRef.current.getBoundingClientRect();
    setDimensions({ width: rect.width, height: rect.height });

    return () => observer.disconnect();
  }, []);

  const fitScale = (pageOriginalSize && dimensions.width > 0 && dimensions.height > 0)
    ? Math.min(
        dimensions.width / pageOriginalSize.width,
        dimensions.height / pageOriginalSize.height
      )
    : null;

  return (
    <div 
      ref={containerRef} 
      className="flex h-full w-full items-center justify-center overflow-hidden"
    >
      <Page
        pageNumber={1}
        scale={fitScale || 0.01}
        renderTextLayer={false}
        renderAnnotationLayer={false}
        onLoadError={onLoadError}
        onLoadSuccess={(page: any) => {
          const viewport = page.getViewport({ scale: 1 });
          setPageOriginalSize({ width: viewport.width, height: viewport.height });
        }}
        className={`${className} ${fitScale ? "opacity-100" : "opacity-0"} transition-opacity duration-300`}
        loading={
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-muted-foreground">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-foreground/10 border-t-primary" />
          </div>
        }
      />
    </div>
  );
}

// ─── PDF first-page renderer ──────────────────────────────────────────────────
// Used inside the lightbox.

function PdfPagePreview({
  url,
}: {
  url: string;
}) {
  const [loadError, setLoadError] = useState(false);

  if (loadError) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center text-muted-foreground w-full h-full">
        <AlertTriangle className="h-10 w-10 text-primary/40" />
        <p className="font-serif text-lg font-semibold text-foreground/50">
          Unable to render PDF preview
        </p>
        <p className="text-sm opacity-60 max-w-xs">
          The file may be corrupt or unsupported. Use the buttons below to open
          or download the original PDF.
        </p>
      </div>
    );
  }

  return (
    <Document
      file={url}
      onLoadError={() => setLoadError(true)}
      loading={
        <div className="flex items-center justify-center py-20 w-full h-full">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-foreground/10 border-t-primary" />
        </div>
      }
      className="flex h-full w-full items-center justify-center"
    >
      <PdfFitPage 
        className="shadow-[0_30px_80px_hsl(0_0%_0%/0.5)]" 
        onLoadError={() => setLoadError(true)} 
      />
    </Document>
  );
}

// ─── Lightbox ─────────────────────────────────────────────────────────────────

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3.0;
const ZOOM_STEP = 0.25;

interface LightboxProps {
  cert: Certification;
  asset: CertAsset | null;
  allCerts: Certification[];
  onClose: () => void;
  onNavigate: (id: string) => void;
}

function CertLightbox({
  cert,
  asset,
  allCerts,
  onClose,
  onNavigate,
}: LightboxProps) {
  const [zoom, setZoom] = useState(1);
  const [imgError, setImgError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentIndex = allCerts.findIndex((c) => c.id === cert.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < allCerts.length - 1;

  const hasVerification =
    Boolean(cert.verificationUrl) && cert.verificationUrl !== "#";

  // Reset zoom & error state when certificate changes
  useEffect(() => {
    setZoom(1);
    setImgError(false);
  }, [cert.id]);

  // Keyboard: Escape, ArrowLeft, ArrowRight, +/- zoom
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "ArrowLeft"  && hasPrev) onNavigate(allCerts[currentIndex - 1].id);
      if (e.key === "ArrowRight" && hasNext)  onNavigate(allCerts[currentIndex + 1].id);
      if ((e.key === "+" || e.key === "=") && zoom < MAX_ZOOM) setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP));
      if (e.key === "-" && zoom > MIN_ZOOM)                     setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP));
      if (e.key === "0") setZoom(1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [cert.id, currentIndex, hasPrev, hasNext, allCerts, onClose, onNavigate, zoom]);

  // Wheel zoom on the preview area
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
    setZoom((z) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z + delta)));
  }, []);

  // Compute lightbox preview content width (used for some logic if needed)
  const previewMaxWidth = Math.min(window.innerWidth * 0.88, 900);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex flex-col"
      style={{ backgroundColor: "hsl(260 30% 4% / 0.97)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
    >
      {/* ── Top bar ── */}
      <div
        className="relative flex shrink-0 items-center justify-between px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title */}
        <div className="min-w-0 pr-4">
          <span className="block text-[10px] font-bold uppercase tracking-widest text-primary/80">
            {cert.category}
          </span>
          <h2 className="truncate text-sm font-semibold text-foreground/90 sm:text-base">
            {cert.title}
          </h2>
        </div>

        {/* Zoom + close controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          {/* Zoom controls — hide on very small screens */}
          <div className="hidden items-center gap-1 sm:flex">
            <button
              onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP))}
              disabled={zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              className="flex h-8 w-8 items-center justify-center rounded-full text-foreground/60 transition hover:bg-white/5 hover:text-foreground disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="w-10 text-center text-xs tabular-nums text-foreground/40">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP))}
              disabled={zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              className="flex h-8 w-8 items-center justify-center rounded-full text-foreground/60 transition hover:bg-white/5 hover:text-foreground disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            {zoom !== 1 && (
              <button
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="flex h-8 w-8 items-center justify-center rounded-full text-foreground/60 transition hover:bg-white/5 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="mx-1 hidden h-5 w-px bg-foreground/10 sm:block" />

          <button
            onClick={onClose}
            aria-label="Close lightbox"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/10 bg-white/5 text-foreground/70 backdrop-blur-sm transition hover:border-foreground/25 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* ── Preview area ── */}
      <div
        ref={containerRef}
        className="relative flex flex-1 items-center justify-center overflow-auto"
        onClick={(e) => e.stopPropagation()}
        onWheel={handleWheel}
        style={{ cursor: zoom > 1 ? "grab" : "default" }}
      >
        {/* Prev arrow */}
        {hasPrev && (
          <button
            onClick={() => onNavigate(allCerts[currentIndex - 1].id)}
            aria-label="Previous certificate"
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 bg-card/80 text-foreground/70 backdrop-blur-sm transition hover:border-foreground/25 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:left-5 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        {/* Certificate preview */}
        <AnimatePresence mode="wait">
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="flex items-center justify-center px-14 py-4"
            style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
          >
            {!asset ? (
              /* No asset */
              <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-foreground/10 bg-card/40 p-16 text-center backdrop-blur-sm">
                <FileText className="h-16 w-16 text-muted-foreground/20" />
                <div>
                  <p className="font-serif text-xl font-bold text-foreground/50 mb-2">
                    No certificate file attached
                  </p>
                  <p className="text-sm text-muted-foreground/50 max-w-xs">
                    Add the file to{" "}
                    <code className="rounded bg-foreground/5 px-1 font-mono text-xs">
                      src/assets/certifications/
                    </code>{" "}
                    and set the <em>asset</em> field.
                  </p>
                </div>
              </div>
            ) : asset.type === "image" ? (
              /* Image lightbox */
              imgError ? (
                <div className="flex flex-col items-center gap-4 p-12 text-muted-foreground">
                  <ImageOff className="h-12 w-12 opacity-25" />
                  <p className="font-serif text-lg text-foreground/50">
                    Image could not be loaded
                  </p>
                </div>
              ) : (
                <img
                  src={asset.url}
                  alt={cert.title}
                  className="max-h-[80vh] w-[88vw] w-auto rounded-xl object-contain shadow-[0_30px_80px_hsl(0_0%_0%/0.5)]"
                  style={{ maxWidth: '900px' }}
                  onError={() => setImgError(true)}
                  draggable={false}
                />
              )
            ) : (
              /* PDF — react-pdf renders page 1 as canvas (image-style) */
              <div 
                className="flex items-center justify-center"
                style={{ width: '88vw', maxWidth: '900px', height: '80vh' }}
              >
                <PdfPagePreview url={asset.url} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Next arrow */}
        {hasNext && (
          <button
            onClick={() => onNavigate(allCerts[currentIndex + 1].id)}
            aria-label="Next certificate"
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 bg-card/80 text-foreground/70 backdrop-blur-sm transition hover:border-foreground/25 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:right-5 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}

        {/* Counter */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-foreground/10 bg-card/60 px-3 py-1 text-xs text-foreground/40 backdrop-blur-sm">
          {currentIndex + 1} / {allCerts.length}
        </div>
      </div>

      {/* ── Bottom action bar ── */}
      <div
        className="shrink-0 border-t border-foreground/8 bg-card/30 px-4 py-3 backdrop-blur-sm sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
          {/* Meta */}
          <p className="text-sm text-muted-foreground/70 truncate max-w-xs sm:max-w-none">
            {[cert.issuer, cert.platform, cert.date].filter(Boolean).join(" · ")}
            {cert.credentialId && (
              <span className="ml-2 font-mono text-xs text-muted-foreground/40">
                ID: {cert.credentialId}
              </span>
            )}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {asset && asset.type === "pdf" && (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="h-8 rounded-full border-foreground/15 text-xs hover:border-foreground/30"
              >
                <a href={asset.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-1.5 h-3 w-3" />
                  Open PDF
                </a>
              </Button>
            )}

            {asset && (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="h-8 rounded-full border-foreground/15 text-xs hover:border-foreground/30"
              >
                <a href={asset.url} download={cert.asset ?? cert.title}>
                  <Download className="mr-1.5 h-3 w-3" />
                  Download
                </a>
              </Button>
            )}

            {hasVerification && (
              <Button
                asChild
                size="sm"
                className="h-8 rounded-full bg-primary/10 text-xs text-primary hover:bg-primary/20"
              >
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify Credential
                  <ExternalLink className="ml-1.5 h-3 w-3" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Card thumbnail faces ─────────────────────────────────────────────────────

function PdfCardFace({ url, title, issuer }: { url: string; title: string; issuer?: string }) {
  const [loadError, setLoadError] = useState(false);

  if (loadError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent p-6 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
          <FileText className="h-6 w-6 text-primary" />
        </div>
        <div>
          <p className="mb-1 text-[9px] font-bold uppercase tracking-widest text-primary">PDF</p>
          <p className="line-clamp-2 text-sm font-semibold leading-snug text-foreground/80">
            {title}
          </p>
          {issuer && (
            <p className="mt-1 line-clamp-1 text-xs text-muted-foreground/60">{issuer}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center p-4">
      <Document
        file={url}
        onLoadError={() => setLoadError(true)}
        className="flex h-full w-full items-center justify-center"
        loading={
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-muted-foreground">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-foreground/10 border-t-primary" />
            <span className="text-xs opacity-50">Loading preview...</span>
          </div>
        }
      >
        <PdfFitPage 
          className="transition-transform duration-500 group-hover:scale-105 shadow-md"
          onLoadError={() => setLoadError(true)} 
        />
      </Document>
    </div>
  );
}

function ImageCardFace({ url, title }: { url: string; title: string }) {
  const [errored, setErrored] = useState(false);
  if (errored) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
        <ImageOff className="h-8 w-8 opacity-25" />
        <span className="text-xs opacity-50">Image unavailable</span>
      </div>
    );
  }
  return (
    <img
      src={url}
      alt={title}
      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
      loading="lazy"
      onError={() => setErrored(true)}
    />
  );
}

function NoAssetFace({ title }: { title: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-muted-foreground">
      <FileText className="h-10 w-10 opacity-20" />
      <span className="line-clamp-2 font-serif text-sm opacity-40">{title}</span>
    </div>
  );
}

// ─── Certificate card ─────────────────────────────────────────────────────────

function CertCard({
  cert,
  onSelect,
}: {
  cert: Certification;
  onSelect: (id: string) => void;
}) {
  const asset = getCertAsset(cert);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-card/40 backdrop-blur-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_12px_40px_hsl(var(--primary)/0.08)]"
    >
      {/* Thumbnail */}
      <div
        className="relative flex items-center justify-center w-full aspect-[4/3] cursor-pointer overflow-hidden bg-muted/10"
        onClick={() => onSelect(cert.id)}
        role="button"
        tabIndex={0}
        aria-label={`View ${cert.title}`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(cert.id);
          }
        }}
      >
        {!asset ? (
          <NoAssetFace title={cert.title} />
        ) : asset.type === "image" ? (
          <ImageCardFace url={asset.url} title={cert.title} />
        ) : (
          <PdfCardFace url={asset.url} title={cert.title} issuer={cert.issuer} />
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-background/0 transition-all duration-300 group-hover:bg-background/30">
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            className="rounded-full bg-background/90 p-3 text-foreground opacity-0 shadow-xl backdrop-blur-sm transition-all group-hover:opacity-100"
          >
            <Maximize2 className="h-5 w-5" />
          </motion.div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-grow flex-col p-5">
        <span className="mb-1.5 text-[9px] font-bold uppercase tracking-widest text-primary">
          {cert.category}
        </span>
        <h2 className="line-clamp-2 text-sm font-bold leading-snug text-foreground sm:text-base">
          {cert.title}
        </h2>
        {cert.issuer && (
          <p className="mt-1 text-xs text-muted-foreground">{cert.issuer}</p>
        )}
        {cert.platform && cert.platform !== cert.issuer && (
          <p className="mt-0.5 text-xs text-muted-foreground/55">{cert.platform}</p>
        )}
        {cert.date && (
          <p className="mt-auto pt-3 text-xs text-muted-foreground/45">{cert.date}</p>
        )}
      </div>

      {/* Actions row */}
      <div className="flex items-center gap-2 border-t border-foreground/5 px-5 py-3">
        <button
          onClick={() => onSelect(cert.id)}
          className="rounded-full bg-primary/[0.08] px-4 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          View Certificate
        </button>
        {asset && (
          <a
            href={asset.url}
            download={cert.asset ?? cert.title}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Download ${cert.title}`}
            className="rounded-full border border-foreground/10 p-1.5 text-muted-foreground/60 transition hover:border-foreground/25 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Download className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Certificates() {
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered =
    filter === "All"
      ? certificates
      : certificates.filter((c) => c.category === filter);

  const activeCert = selectedId
    ? (certificates.find((c) => c.id === selectedId) ?? null)
    : null;

  const activeAsset = activeCert ? getCertAsset(activeCert) : null;

  useEffect(() => {
    document.title = "Certificates | Somesh Kumar Sahoo";
  }, []);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = selectedId ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedId]);

  const handleClose   = useCallback(() => setSelectedId(null), []);
  const handleNavigate = useCallback((id: string) => setSelectedId(id), []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground pt-32 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(var(--primary)/0.07),transparent_45%)]" />
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-20" />

      <section className="relative px-5 sm:px-8 lg:px-12">
        <div className="relative z-10 mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-primary">
              Continuous Learning
            </p>
            <h1 className="text-5xl font-bold leading-none text-foreground sm:text-7xl">
              My <span className="text-primary">Certificates</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground">
              {certificates.length} verified credentials across AI, cloud, security,
              programming, and more.
            </p>
          </div>

          {/* Filters */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  filter === cat
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-foreground/10 bg-card/40 text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((cert) => (
                <CertCard key={cert.id} cert={cert} onSelect={setSelectedId} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="mt-20 text-center text-muted-foreground">
              No certificates in this category.
            </p>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedId && activeCert && (
          <CertLightbox
            cert={activeCert}
            asset={activeAsset}
            allCerts={certificates}
            onClose={handleClose}
            onNavigate={handleNavigate}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
