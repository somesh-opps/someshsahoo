import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { achievements } from "../data";
import { Achievement, AchievementType } from "../data";
import { AchievementCollage } from "../components/AchievementCollage";
import { AchievementModal } from "../components/AchievementModal";

/* ── constants ───────────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const TYPE_LABELS: Record<string, string> = {
  hackathon:   "Hackathon",
  "project-competition": "Project Competition",
  competition: "Competition",
  academic:    "Academic",
  research:    "Research",
  personal:    "Personal",
  award:       "Award",
  conference:  "Conference",
  "tech-talk": "Tech Talk",
  bootcamp:    "Bootcamp",
  workshop:    "Workshop",
};

/** Subtle accent color per type — all derived from existing CSS vars */
const TYPE_ACCENT: Record<string, string> = {
  hackathon:   "text-primary border-primary/30 bg-primary/10",
  "project-competition": "text-[hsl(var(--project-orange))] border-[hsl(var(--project-orange))/0.3] bg-[hsl(var(--project-orange))/0.08]",
  competition: "text-[hsl(var(--project-orange))] border-[hsl(var(--project-orange))/0.3] bg-[hsl(var(--project-orange))/0.08]",
  academic:    "text-[hsl(var(--project-green))] border-[hsl(var(--project-green))/0.3] bg-[hsl(var(--project-green))/0.08]",
  research:    "text-[hsl(var(--neon-blue))] border-[hsl(var(--neon-blue))/0.3] bg-[hsl(var(--neon-blue))/0.08]",
  personal:    "text-[hsl(var(--neon-purple))] border-[hsl(var(--neon-purple))/0.3] bg-[hsl(var(--neon-purple))/0.08]",
  award:       "text-primary border-primary/30 bg-primary/10",
  conference:  "text-[hsl(var(--neon-teal))] border-[hsl(var(--neon-teal))/0.3] bg-[hsl(var(--neon-teal))/0.08]",
  "tech-talk": "text-primary border-primary/30 bg-primary/10",
  bootcamp:    "text-[hsl(var(--project-green))] border-[hsl(var(--project-green))/0.3] bg-[hsl(var(--project-green))/0.08]",
  workshop:    "text-[hsl(var(--project-orange))] border-[hsl(var(--project-orange))/0.3] bg-[hsl(var(--project-orange))/0.08]",
};

/* ── filter tabs ─────────────────────────────────────────────────────── */

const ALL_FILTER = "all";

function FilterTabs({
  types,
  active,
  onChange,
}: {
  types: AchievementType[];
  active: string;
  onChange: (t: string) => void;
}) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <FilterTab label="All" value={ALL_FILTER} active={active} onChange={onChange} />
      {types.map((t) => (
        <FilterTab key={t} label={TYPE_LABELS[t] ?? t} value={t} active={active} onChange={onChange} />
      ))}
    </div>
  );
}

function FilterTab({
  label,
  value,
  active,
  onChange,
}: {
  label: string;
  value: string;
  active: string;
  onChange: (v: string) => void;
}) {
  const isActive = value === active;
  return (
    <button
      onClick={() => onChange(value)}
      className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-widest transition-all duration-200 ${
        isActive
          ? "border-primary bg-primary/15 text-primary"
          : "border-foreground/10 bg-card/30 text-muted-foreground hover:border-foreground/25 hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );
}

/* ── Achievement card ────────────────────────────────────────────────── */

function AchievementCard({
  achievement,
  index,
  onClick,
}: {
  achievement: Achievement;
  index: number;
  onClick: (a: Achievement) => void;
}) {
  const typeAccent  = TYPE_ACCENT[achievement.type] ?? TYPE_ACCENT.hackathon;
  const typeLabel   = TYPE_LABELS[achievement.type]  ?? achievement.type;
  const allCerts    = Array.isArray(achievement.certificates) ? achievement.certificates : [];
  const cardCert    = allCerts.length > 0 ? [allCerts[0]] : [];    // only first cert on card
  const extraCerts  = allCerts.length > 1 ? allCerts.length - 1 : 0;  // hidden certs count
  const hasImages   = (achievement.images?.length ?? 0) > 0;
  const hasVisuals  = hasImages || cardCert.length > 0;

  return (
    <motion.article
      className="group flex flex-col"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: "easeOut" }}
    >
      <button
        onClick={() => onClick(achievement)}
        className="flex flex-col flex-1 text-left w-full outline-none"
        aria-label={`View details for ${achievement.title}`}
      >
        {/* Ordinal + type row */}
        <div className="mb-4 flex w-full items-center justify-between">
          <div className="flex items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            <span>{String(achievement.order || index + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-foreground/15" />
            <span>{typeLabel}</span>
          </div>
          {achievement.result && (() => {
            const r = achievement.result.toLowerCase();
            const isGreen = r === "winner" || r === "finalist" || r === "completed batch";
            const resultStyles = isGreen
              ? "text-[hsl(var(--project-green))] border-[hsl(var(--project-green))/0.3] bg-[hsl(var(--project-green))/0.08]"
              : typeAccent;
            return (
              <span className={`rounded-full border px-3 py-1 text-[0.62rem] font-bold uppercase tracking-wider ${resultStyles}`}>
                {achievement.result}
              </span>
            );
          })()}
        </div>

        {/* Title */}
        <h3 className="mb-5 font-serif text-[2rem] font-light leading-none text-foreground sm:text-[2.4rem] transition-colors group-hover:text-primary">
          {achievement.title}
        </h3>

        {/* Collage / placeholder */}
        <div className="mb-3 overflow-hidden rounded-[1.2rem] border border-foreground/10 transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] group-hover:border-primary/20">
          {hasVisuals ? (
            <AchievementCollage
              images={achievement.images ?? []}
              certificates={cardCert}
              title={achievement.title}
            />
          ) : (
            /* Stylised placeholder when neither images nor certificates are available */
            <div className="relative h-52 overflow-hidden bg-gradient-to-br from-card/60 to-card/30">
              <div className="absolute inset-0 hero-grid opacity-20" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                <span className={`inline-flex rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${typeAccent}`}>
                  {typeLabel}
                </span>
                <p className="font-serif text-lg font-light text-foreground/50">{achievement.event || achievement.title}</p>
                {achievement.date && <p className="text-xs text-muted-foreground">{achievement.date}</p>}
              </div>
            </div>
          )}
        </div>

        {/* +N more certificates hint (only when multiple certs exist) */}
        {extraCerts > 0 && (
          <p className="mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-primary/60">
            +{extraCerts} more {extraCerts === 1 ? "certificate" : "certificates"} in popup
          </p>
        )}

        {/* Short description */}
        {achievement.shortDescription && (
          <p className="mb-4 text-sm font-light leading-relaxed text-muted-foreground line-clamp-3">
            {achievement.shortDescription}
          </p>
        )}

        {/* Meta row */}
        <div className="mt-auto flex flex-wrap items-center gap-3 text-[0.7rem] font-medium uppercase tracking-wider text-muted-foreground">
          {achievement.organization && <span>{achievement.organization}</span>}
          {achievement.organization && achievement.date && <span className="opacity-40">·</span>}
          {achievement.date && <span>{achievement.date}</span>}
          <span className="ml-auto text-primary opacity-0 transition-opacity group-hover:opacity-100">
            Explore →
          </span>
        </div>
      </button>
    </motion.article>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default function Achievements() {
  useEffect(() => {
    document.title = "Achievements | Somesh Kumar Sahoo";
  }, []);

  const [filter, setFilter]     = useState<string>(ALL_FILTER);
  const [selected, setSelected] = useState<Achievement | null>(null);

  // Sorted by order (already done in index.ts but guarantee it here too)
  const sorted = useMemo(
    () => [...achievements].sort((a, b) => (a.order ?? 99) - (b.order ?? 99)),
    []
  );

  // Distinct types that actually appear in data, in order of first occurrence
  const types = useMemo<AchievementType[]>(() => {
    const seen = new Set<AchievementType>();
    sorted.forEach((a) => seen.add(a.type));
    return Array.from(seen);
  }, [sorted]);

  const visible = useMemo(
    () => (filter === ALL_FILTER ? sorted : sorted.filter((a) => a.type === filter)),
    [sorted, filter]
  );

  return (
    <>
      <main className="relative min-h-screen overflow-hidden bg-background text-foreground pt-32 pb-24">
        {/* Ambient background */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(var(--primary)/0.09),transparent_45%),radial-gradient(circle_at_85%_15%,hsl(var(--primary)/0.05),transparent_35%)]" />
        <div className="hero-grid absolute inset-0 opacity-25 pointer-events-none" />

        <section className="relative px-5 sm:px-8 lg:px-12">
          <motion.div
            className="relative z-10 mx-auto max-w-7xl"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Header */}
            <div className="mb-14 text-center">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-primary">
                Milestones &amp; Victories
              </p>
              <h1 className="font-serif text-5xl font-light leading-none text-foreground sm:text-7xl">
                My{" "}
                <span className="bg-gradient-to-r from-primary to-[hsl(var(--project-orange))] bg-clip-text text-transparent">
                  Achievements &amp; Experiences
                </span>
              </h1>
              <p className="mx-auto mt-7 max-w-2xl text-base text-muted-foreground">
                From awards, hackathons, competitions, research, conferences, tech talks, bootcamps, workshops, and personal milestones — every achievement tells a story of dedication, applied intelligence, and persistence.
              </p>
            </div>

            {/* Filter tabs */}
            {types.length > 1 && (
              <motion.div
                className="mb-14"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <FilterTabs types={types} active={filter} onChange={setFilter} />
              </motion.div>
            )}

            {/* Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                className="grid gap-x-14 gap-y-20 sm:grid-cols-2 lg:grid-cols-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
              >
                {visible.map((achievement, index) => (
                  <AchievementCard
                    key={achievement.id}
                    achievement={achievement}
                    index={index}
                    onClick={setSelected}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {visible.length === 0 && (
              <p className="py-24 text-center text-muted-foreground">
                No achievements in this category yet.
              </p>
            )}
          </motion.div>
        </section>
      </main>

      <AchievementModal achievement={selected} onClose={() => setSelected(null)} />
    </>
  );
}
