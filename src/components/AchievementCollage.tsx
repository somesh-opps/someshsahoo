import { useState } from "react";

interface AchievementCollageProps {
  images: string[];
  title: string;
  className?: string;
}

/** Resolves achievement image strings.
 *  - absolute URLs (http/https) → passed through
 *  - empty string / undefined    → null (use placeholder)
 *  - filename                    → attempt import.meta.glob map
 */
const achievementImageModules = import.meta.glob<{ default: string }>(
  "../assets/achievements/*",
  { eager: true }
);

function resolveAchievementImage(filename: string): string | null {
  if (!filename) return null;
  if (filename.startsWith("http://") || filename.startsWith("https://")) return filename;
  const key = `../assets/achievements/${filename}`;
  const mod = achievementImageModules[key];
  return mod?.default ?? null;
}

const PLACEHOLDER = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800";

function CollageImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [error, setError] = useState(false);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={error ? PLACEHOLDER : src}
        alt={alt}
        onError={() => setError(true)}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        loading="lazy"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}

export function AchievementCollage({ images, title, className = "" }: AchievementCollageProps) {
  const resolved = images
    .map(resolveAchievementImage)
    .filter((s): s is string => s !== null);

  // Always have at least 1 source to display
  const srcs = resolved.length > 0 ? resolved : [PLACEHOLDER];
  const count = srcs.length;
  const extra = count > 4 ? count - 4 : 0;
  const display = srcs.slice(0, 4);

  // ── 1 image ──────────────────────────────────────────────────────────
  if (count === 1) {
    return (
      <div className={`relative aspect-[16/9] overflow-hidden rounded-2xl border border-foreground/10 bg-card/30 ${className}`}>
        <CollageImage src={display[0]} alt={title} className="h-full w-full" />
      </div>
    );
  }

  // ── 2 images ─────────────────────────────────────────────────────────
  if (count === 2) {
    return (
      <div className={`grid h-52 grid-cols-2 gap-1.5 overflow-hidden rounded-2xl border border-foreground/10 ${className}`}>
        {display.map((src, i) => (
          <CollageImage key={i} src={src} alt={`${title} ${i + 1}`} className="h-full w-full" />
        ))}
      </div>
    );
  }

  // ── 3 images ─────────────────────────────────────────────────────────
  if (count === 3) {
    return (
      <div className={`grid h-52 grid-cols-2 gap-1.5 overflow-hidden rounded-2xl border border-foreground/10 ${className}`}>
        <CollageImage src={display[0]} alt={`${title} 1`} className="h-full w-full" />
        <div className="grid grid-rows-2 gap-1.5">
          <CollageImage src={display[1]} alt={`${title} 2`} className="h-full w-full" />
          <CollageImage src={display[2]} alt={`${title} 3`} className="h-full w-full" />
        </div>
      </div>
    );
  }

  // ── 4+ images ────────────────────────────────────────────────────────
  return (
    <div className={`grid h-52 grid-cols-2 gap-1.5 overflow-hidden rounded-2xl border border-foreground/10 ${className}`}>
      <div className="grid grid-rows-2 gap-1.5">
        <CollageImage src={display[0]} alt={`${title} 1`} className="h-full w-full" />
        <CollageImage src={display[1]} alt={`${title} 2`} className="h-full w-full" />
      </div>
      <div className="grid grid-rows-2 gap-1.5">
        <CollageImage src={display[2]} alt={`${title} 3`} className="h-full w-full" />
        <div className="relative">
          <CollageImage src={display[3]} alt={`${title} 4`} className="h-full w-full" />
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

/** Large gallery for inside the modal */
export function AchievementGallery({ images, title }: { images: string[]; title: string }) {
  const resolved = images
    .map(resolveAchievementImage)
    .filter((s): s is string => s !== null);

  if (resolved.length === 0) return null;

  const [active, setActive] = useState(0);

  return (
    <div className="space-y-3">
      {/* Main viewer */}
      <div className="relative overflow-hidden rounded-2xl border border-foreground/10 bg-card/30" style={{ height: "340px" }}>
        <img
          src={resolved[active]}
          alt={`${title} ${active + 1}`}
          className="h-full w-full object-cover"
        />
        {resolved.length > 1 && (
          <>
            <button
              onClick={() => setActive((p) => (p - 1 + resolved.length) % resolved.length)}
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
          {resolved.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition ${
                i === active ? "border-primary" : "border-foreground/10 opacity-60 hover:opacity-100"
              }`}
            >
              <img src={src} alt={`Thumb ${i + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
