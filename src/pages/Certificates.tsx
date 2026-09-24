/**
 * Certificates page
 *
 * Asset pipeline:
 *   certifications.json  →  asset filename  →  resolveCertificateAsset()
 *   →  Vite URL  →  <img> (image) | <iframe> (PDF)
 *
 * Adding a new certificate:
 *   1. Drop the file into src/assets/certifications/
 *   2. Add one entry to src/data/certifications.json  (asset: "filename.ext")
 *   No React changes required.
 */

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Download,
  FileText,
  ImageOff,
  AlertTriangle,
  Maximize2,
} from "lucide-react";
import { certificates } from "../data/certificates";
import type { Certification } from "../data/index";
import { resolveCertificateAsset } from "@/lib/certificateAssets";
import type { CertAsset } from "@/lib/certificateAssets";
import { Button } from "@/components/ui/button";

// ─── Category filter list ─────────────────────────────────────────────────────

const ALL_CATEGORIES = [
  "All",
  ...Array.from(new Set(certificates.map((c) => c.category))).sort(),
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getCertAsset(cert: Certification): CertAsset | null {
  // Prefer the new `asset` field, then fall back to legacy `pdf`/`image`
  if (cert.asset) return resolveCertificateAsset(cert.asset);
  if (cert.pdf)   return resolveCertificateAsset(cert.pdf);
  if (cert.image) return resolveCertificateAsset(cert.image);
  return null;
}

// ─── PDF card thumbnail ───────────────────────────────────────────────────────
// A styled placeholder is shown on the card — the heavy PDF is only loaded
// inside the modal (lazy / on-demand). This keeps the gallery fast.

function PdfCardFace({ title, issuer }: { title: string; issuer: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary/5 to-secondary/10 p-6 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
        <FileText className="h-6 w-6 text-primary" />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">PDF</p>
        <p className="line-clamp-2 text-sm font-semibold text-foreground/80 leading-snug">
          {title}
        </p>
        {issuer && (
          <p className="mt-1 line-clamp-1 text-xs text-muted-foreground/70">{issuer}</p>
        )}
      </div>
    </div>
  );
}

// ─── Image card thumbnail ─────────────────────────────────────────────────────

function ImageCardFace({
  url,
  title,
}: {
  url: string;
  title: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
        <ImageOff className="h-8 w-8 opacity-30" />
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

// ─── No-asset placeholder ─────────────────────────────────────────────────────

function NoAssetFace({ title }: { title: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-muted-foreground">
      <FileText className="h-10 w-10 opacity-20" />
      <span className="font-serif text-sm opacity-40 line-clamp-2">{title}</span>
    </div>
  );
}

// ─── Full-screen modal ────────────────────────────────────────────────────────

function CertModal({
  cert,
  asset,
  onClose,
}: {
  cert: Certification;
  asset: CertAsset | null;
  onClose: () => void;
}) {
  const [pdfError, setPdfError] = useState(false);

  const hasVerification =
    Boolean(cert.verificationUrl) && cert.verificationUrl !== "#";
  const hasCredentialId = Boolean(cert.credentialId);

  // Escape to close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing: ${cert.title}`}
    >
      {/* Close button */}
      <div className="absolute right-5 top-5 z-[110]">
        <button
          onClick={onClose}
          aria-label="Close certificate viewer"
          className="rounded-full border border-foreground/10 bg-card/80 p-3 text-foreground backdrop-blur-sm transition hover:border-primary/40 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Modal panel */}
      <motion.div
        initial={{ scale: 0.95, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 24 }}
        transition={{ type: "spring", stiffness: 340, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-card shadow-[0_40px_100px_hsl(var(--background)/0.7)]"
        style={{ maxHeight: "92vh" }}
      >
        {/* ── Viewer area ── */}
        <div
          className="relative flex-1 overflow-hidden bg-black/20"
          style={{ minHeight: "55vh" }}
        >
          {!asset ? (
            /* No asset file attached at all */
            <div className="flex h-full min-h-[40vh] flex-col items-center justify-center gap-5 p-10 text-center">
              <FileText className="h-14 w-14 text-muted-foreground/20" />
              <div>
                <p className="font-serif text-xl font-bold text-foreground/50 mb-1">
                  No file attached
                </p>
                <p className="text-sm text-muted-foreground/50 max-w-xs">
                  Add the file to{" "}
                  <code className="rounded bg-foreground/5 px-1 font-mono text-xs">
                    src/assets/certifications/
                  </code>{" "}
                  and set the <em>asset</em> field in certifications.json.
                </p>
              </div>
            </div>
          ) : asset.type === "image" ? (
            /* Image viewer */
            <div className="flex h-full min-h-[50vh] items-center justify-center p-4">
              <img
                src={asset.url}
                alt={cert.title}
                className="max-h-[70vh] max-w-full rounded-lg object-contain shadow-lg"
              />
            </div>
          ) : pdfError ? (
            /* PDF fallback when iframe is blocked */
            <div className="flex h-full min-h-[40vh] flex-col items-center justify-center gap-6 p-10 text-center">
              <AlertTriangle className="h-12 w-12 text-primary/40" />
              <div>
                <p className="font-serif text-xl font-bold text-foreground/70 mb-2">
                  Unable to preview this PDF
                </p>
                <p className="text-sm text-muted-foreground/60 max-w-xs mx-auto">
                  Your browser may have blocked the inline PDF viewer. Use the
                  buttons below to open or download the file directly.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button
                  asChild
                  className="rounded-full bg-primary/10 text-primary hover:bg-primary/20"
                >
                  <a href={asset.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" /> Open PDF
                  </a>
                </Button>
                <Button asChild variant="outline" className="rounded-full">
                  <a href={asset.url} download={cert.asset ?? cert.title}>
                    <Download className="mr-2 h-4 w-4" /> Download PDF
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            /* PDF iframe viewer */
            <iframe
              src={`${asset.url}#toolbar=1&navpanes=0&view=FitH`}
              title={cert.title}
              className="h-full w-full"
              style={{ minHeight: "55vh", border: "none" }}
              onError={() => setPdfError(true)}
              allow="fullscreen"
            />
          )}
        </div>

        {/* ── Metadata + actions bar ── */}
        <div className="border-t border-foreground/10 bg-card px-6 py-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            {/* Info */}
            <div className="min-w-0">
              <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-primary">
                {cert.category}
              </span>
              <h3 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
                {cert.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {[cert.issuer, cert.platform, cert.date]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              {hasCredentialId && (
                <p className="mt-1 font-mono text-xs text-muted-foreground/60">
                  ID: {cert.credentialId}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-shrink-0 flex-wrap items-center gap-2">
              {asset && (
                <>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="rounded-full border-foreground/15 hover:border-foreground/30"
                  >
                    <a
                      href={asset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                      {asset.type === "pdf" ? "Open PDF" : "Open Image"}
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="rounded-full border-foreground/15 hover:border-foreground/30"
                  >
                    <a href={asset.url} download={cert.asset ?? cert.title}>
                      <Download className="mr-1.5 h-3.5 w-3.5" />
                      Download
                    </a>
                  </Button>
                </>
              )}
              {hasVerification && (
                <Button
                  asChild
                  size="sm"
                  className="rounded-full bg-primary/10 text-primary hover:bg-primary/20"
                >
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify Credential{" "}
                    <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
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
      transition={{ duration: 0.35 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-card/40 backdrop-blur-sm transition hover:border-primary/30 hover:shadow-[0_8px_40px_hsl(var(--primary)/0.07)]"
    >
      {/* Thumbnail area */}
      <div
        className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-muted/10"
        onClick={() => onSelect(cert.id)}
        role="button"
        tabIndex={0}
        aria-label={`View certificate: ${cert.title}`}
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
          /* PDF → styled placeholder (fast, no heavy render) */
          <PdfCardFace title={cert.title} issuer={cert.issuer} />
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-background/0 transition-colors group-hover:bg-background/25">
          <div className="scale-50 rounded-full bg-background/90 p-3 text-foreground opacity-0 shadow-xl backdrop-blur-sm transition-all group-hover:scale-100 group-hover:opacity-100">
            <Maximize2 className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-grow flex-col p-5 sm:p-6">
        <span className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
          {cert.category}
        </span>
        <h2 className="mb-1 line-clamp-2 text-sm font-bold leading-snug text-foreground sm:text-base">
          {cert.title}
        </h2>
        {cert.issuer && (
          <p className="text-xs text-muted-foreground">{cert.issuer}</p>
        )}
        {cert.platform && cert.platform !== cert.issuer && (
          <p className="mt-0.5 text-xs text-muted-foreground/60">
            {cert.platform}
          </p>
        )}
        {cert.date && (
          <p className="mt-auto pt-3 text-xs text-muted-foreground/50">
            {cert.date}
          </p>
        )}
      </div>

      {/* Inline actions */}
      <div className="flex items-center gap-2 border-t border-foreground/5 px-5 py-3 sm:px-6">
        <button
          onClick={() => onSelect(cert.id)}
          className="rounded-full bg-primary/8 px-4 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          View Certificate
        </button>
        {asset && (
          <a
            href={asset.url}
            download={cert.asset ?? cert.title}
            className="rounded-full border border-foreground/10 p-1.5 text-muted-foreground transition hover:border-foreground/25 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            aria-label={`Download ${cert.title}`}
            onClick={(e) => e.stopPropagation()}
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
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedId]);

  const handleClose = useCallback(() => setSelectedId(null), []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground pt-32 pb-24">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(var(--primary)/0.07),transparent_45%)]" />
      <div className="hero-grid absolute inset-0 pointer-events-none opacity-20" />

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
              {certificates.length} verified credentials across AI, cloud,
              security, programming, and more.
            </p>
          </div>

          {/* Category filters */}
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
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((cert) => (
                <CertCard
                  key={cert.id}
                  cert={cert}
                  onSelect={setSelectedId}
                />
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

      {/* Modal */}
      <AnimatePresence>
        {selectedId && activeCert && (
          <CertModal
            cert={activeCert}
            asset={activeAsset}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
