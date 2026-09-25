import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Github, ExternalLink, Video, Globe, Calendar } from "lucide-react";
import { Achievement } from "@/data";
import { AchievementGallery } from "./AchievementCollage";

/* ── helpers ─────────────────────────────────────────────────────────── */

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-5 font-serif text-2xl font-light text-foreground">{children}</h3>
  );
}

function EyebrowLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
      {children}
    </p>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 rounded-xl border border-foreground/5 bg-card/20 p-4">
          <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <span className="text-sm font-light leading-relaxed text-muted-foreground">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function TechList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t, i) => (
        <span key={i} className="rounded-md border border-foreground/10 bg-background/50 px-2.5 py-1 text-xs font-medium text-foreground/80">
          {t}
        </span>
      ))}
    </div>
  );
}

function LinksBar({ links, github, demo, video }: {
  links?: Achievement["links"];
  github?: string;
  demo?: string;
  video?: string;
}) {
  const gh = links?.github || github || "";
  const dm = links?.demo || demo || "";
  const vd = links?.video || video || "";
  const ws = links?.website || "";
  const ev = links?.event || "";
  if (!gh && !dm && !vd && !ws && !ev) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {dm && dm !== "#" && (
        <a href={dm} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
          <ExternalLink className="h-4 w-4" /> Live Demo
        </a>
      )}
      {gh && gh !== "#" && (
        <a href={gh} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border border-foreground/20 bg-card/40 px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-foreground/40 hover:bg-card">
          <Github className="h-4 w-4" /> Source Code
        </a>
      )}
      {vd && vd !== "#" && (
        <a href={vd} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border border-foreground/20 bg-card/40 px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-foreground/40 hover:bg-card">
          <Video className="h-4 w-4" /> Watch Video
        </a>
      )}
      {ws && ws !== "#" && (
        <a href={ws} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border border-foreground/20 bg-card/40 px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-foreground/40 hover:bg-card">
          <Globe className="h-4 w-4" /> Website
        </a>
      )}
      {ev && ev !== "#" && (
        <a href={ev} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border border-foreground/20 bg-card/40 px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-foreground/40 hover:bg-card">
          <Calendar className="h-4 w-4" /> Event Link
        </a>
      )}
    </div>
  );
}

/* ── Type-specific content renderers ────────────────────────────────── */

function HackathonContent({ a }: { a: Achievement }) {
  return (
    <>
      {/* Image gallery */}
      {a.images && a.images.length > 0 && (
        <div className="mb-12">
          <AchievementGallery images={a.images} title={a.title} />
        </div>
      )}

      {/* What I built */}
      {a.project?.description && (
        <div className="mb-12">
          <SectionHeading>What I Built</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">
            {a.project.description}
          </p>
        </div>
      )}

      {/* Problem / Solution */}
      {(a.problem || a.solution) && (
        <div className="mb-12 grid gap-8 md:grid-cols-2">
          {a.problem && (
            <div>
              <SectionHeading>Problem</SectionHeading>
              <p className="font-light leading-relaxed text-muted-foreground">{a.problem}</p>
            </div>
          )}
          {a.solution && (
            <div>
              <SectionHeading>Solution</SectionHeading>
              <p className="font-light leading-relaxed text-muted-foreground">{a.solution}</p>
            </div>
          )}
        </div>
      )}

      {/* My Role */}
      {a.role && (
        <div className="mb-12">
          <SectionHeading>My Role</SectionHeading>
          <p className="text-sm font-medium text-foreground/90 md:text-base">{a.role}</p>
        </div>
      )}

      {/* Team */}
      {a.team && (a.team.size || (a.team.members && a.team.members.length > 0)) && (
        <div className="mb-12">
          <SectionHeading>Team</SectionHeading>
          {a.team.size ? (
            <p className="mb-3 text-sm text-muted-foreground">Team size: <span className="font-medium text-foreground">{a.team.size}</span></p>
          ) : null}
          {a.team.members && a.team.members.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {a.team.members.map((m, i) => (
                <span key={i} className="rounded-full border border-foreground/10 bg-card/40 px-3 py-1.5 text-xs text-muted-foreground">{m}</span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Key Features */}
      {a.project?.features && a.project.features.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Key Features</SectionHeading>
          <BulletList items={a.project.features} />
        </div>
      )}

      {/* Tech Stack */}
      {a.project?.technologies && a.project.technologies.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Tech Stack</SectionHeading>
          <TechList items={a.project.technologies} />
        </div>
      )}

      {/* My Contribution */}
      {a.contributions && a.contributions.length > 0 && (
        <div className="mb-12">
          <SectionHeading>My Contribution</SectionHeading>
          <BulletList items={a.contributions} />
        </div>
      )}

      {/* Highlights */}
      {a.highlights && a.highlights.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Highlights</SectionHeading>
          <BulletList items={a.highlights} />
        </div>
      )}

      {/* Links */}
      {a.links && (
        <div className="mb-12">
          <SectionHeading>Links</SectionHeading>
          <LinksBar links={a.links} />
        </div>
      )}
    </>
  );
}

function CompetitionContent({ a }: { a: Achievement }) {
  return (
    <>
      {a.images && a.images.length > 0 && (
        <div className="mb-12"><AchievementGallery images={a.images} title={a.title} /></div>
      )}

      {a.description && (
        <div className="mb-12">
          <SectionHeading>About the Competition</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">{a.description}</p>
        </div>
      )}

      {a.project?.description && (
        <div className="mb-12">
          <SectionHeading>What I Presented</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">{a.project.description}</p>
        </div>
      )}

      {a.role && (
        <div className="mb-12">
          <SectionHeading>My Role</SectionHeading>
          <p className="text-sm font-medium text-foreground/90">{a.role}</p>
        </div>
      )}

      {a.highlights && a.highlights.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Highlights</SectionHeading>
          <BulletList items={a.highlights} />
        </div>
      )}

      {a.project?.technologies && a.project.technologies.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Technologies</SectionHeading>
          <TechList items={a.project.technologies} />
        </div>
      )}

      {a.links && <div className="mb-12"><LinksBar links={a.links} /></div>}
    </>
  );
}

function AcademicContent({ a }: { a: Achievement }) {
  return (
    <>
      {a.images && a.images.length > 0 && (
        <div className="mb-12"><AchievementGallery images={a.images} title={a.title} /></div>
      )}

      {a.description && (
        <div className="mb-12">
          <SectionHeading>About This Achievement</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">{a.description}</p>
        </div>
      )}

      {a.reason && (
        <div className="mb-12">
          <SectionHeading>Why I Received It</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.reason}</p>
        </div>
      )}

      {a.academicContext && (
        <div className="mb-12">
          <SectionHeading>Academic Context</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.academicContext}</p>
        </div>
      )}

      {a.performance && (
        <div className="mb-12">
          <SectionHeading>Performance</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.performance}</p>
        </div>
      )}

      {a.links && <div className="mb-12"><LinksBar links={a.links} /></div>}
    </>
  );
}

function ResearchContent({ a }: { a: Achievement }) {
  return (
    <>
      {a.images && a.images.length > 0 && (
        <div className="mb-12"><AchievementGallery images={a.images} title={a.title} /></div>
      )}

      {a.description && (
        <div className="mb-12">
          <SectionHeading>Overview</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">{a.description}</p>
        </div>
      )}

      {a.researchFocus && (
        <div className="mb-12">
          <SectionHeading>Research Focus</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.researchFocus}</p>
        </div>
      )}

      {a.problem && (
        <div className="mb-12">
          <SectionHeading>Problem</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.problem}</p>
        </div>
      )}

      {a.contributions && a.contributions.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Contribution</SectionHeading>
          <BulletList items={a.contributions} />
        </div>
      )}

      {a.outcome && (
        <div className="mb-12">
          <SectionHeading>Outcome</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.outcome}</p>
        </div>
      )}

      {a.links && <div className="mb-12"><LinksBar links={a.links} /></div>}
    </>
  );
}

function PersonalContent({ a }: { a: Achievement }) {
  return (
    <>
      {a.images && a.images.length > 0 && (
        <div className="mb-12"><AchievementGallery images={a.images} title={a.title} /></div>
      )}

      {a.description && (
        <div className="mb-12">
          <SectionHeading>The Story</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">{a.description}</p>
        </div>
      )}

      {a.whyItMatters && (
        <div className="mb-12">
          <SectionHeading>Why It Matters</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.whyItMatters}</p>
        </div>
      )}

      {a.personalContext && (
        <div className="mb-12">
          <SectionHeading>Context</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.personalContext}</p>
        </div>
      )}

      {a.links && <div className="mb-12"><LinksBar links={a.links} /></div>}
    </>
  );
}

function AwardContent({ a }: { a: Achievement }) {
  return (
    <>
      {a.images && a.images.length > 0 && (
        <div className="mb-12"><AchievementGallery images={a.images} title={a.title} /></div>
      )}

      {a.description && (
        <div className="mb-12">
          <SectionHeading>Recognition</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">{a.description}</p>
        </div>
      )}

      {a.reason && (
        <div className="mb-12">
          <SectionHeading>Reason</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.reason}</p>
        </div>
      )}

      {a.highlights && a.highlights.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Impact</SectionHeading>
          <BulletList items={a.highlights} />
        </div>
      )}

      {a.links && <div className="mb-12"><LinksBar links={a.links} /></div>}
    </>
  );
}

function ConferenceContent({ a }: { a: Achievement }) {
  return (
    <>
      {a.images && a.images.length > 0 && (
        <div className="mb-12"><AchievementGallery images={a.images} title={a.title} /></div>
      )}

      {a.description && (
        <div className="mb-12">
          <SectionHeading>About the Event</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">{a.description}</p>
        </div>
      )}

      {a.topic && (
        <div className="mb-12">
          <SectionHeading>Topic</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.topic}</p>
        </div>
      )}

      {a.speakers && a.speakers.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Speakers</SectionHeading>
          <BulletList items={a.speakers} />
        </div>
      )}

      {a.learnings && a.learnings.length > 0 && (
        <div className="mb-12">
          <SectionHeading>What I Learned</SectionHeading>
          <BulletList items={a.learnings} />
        </div>
      )}

      {a.experience && (
        <div className="mb-12">
          <SectionHeading>My Experience</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.experience}</p>
        </div>
      )}

      {a.highlights && a.highlights.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Highlights</SectionHeading>
          <BulletList items={a.highlights} />
        </div>
      )}

      {a.links && <div className="mb-12"><LinksBar links={a.links} /></div>}
    </>
  );
}

function TechTalkContent({ a }: { a: Achievement }) {
  return (
    <>
      {a.images && a.images.length > 0 && (
        <div className="mb-12"><AchievementGallery images={a.images} title={a.title} /></div>
      )}

      {a.topic && (
        <div className="mb-12">
          <SectionHeading>Topic</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.topic}</p>
        </div>
      )}

      {a.description && (
        <div className="mb-12">
          <SectionHeading>About the Talk</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">{a.description}</p>
        </div>
      )}

      {a.keyTakeaways && a.keyTakeaways.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Key Takeaways</SectionHeading>
          <BulletList items={a.keyTakeaways} />
        </div>
      )}

      {a.experience && (
        <div className="mb-12">
          <SectionHeading>My Experience</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.experience}</p>
        </div>
      )}

      {a.links && <div className="mb-12"><LinksBar links={a.links} /></div>}
    </>
  );
}

function BootcampContent({ a }: { a: Achievement }) {
  return (
    <>
      {a.images && a.images.length > 0 && (
        <div className="mb-12"><AchievementGallery images={a.images} title={a.title} /></div>
      )}

      {a.focus && (
        <div className="mb-12">
          <SectionHeading>Focus</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.focus}</p>
        </div>
      )}

      {a.topics && a.topics.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Topics</SectionHeading>
          <BulletList items={a.topics} />
        </div>
      )}

      {a.technologies && a.technologies.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Technologies</SectionHeading>
          <TechList items={a.technologies} />
        </div>
      )}

      {a.handsOnWork && (
        <div className="mb-12">
          <SectionHeading>Hands-On Work</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.handsOnWork}</p>
        </div>
      )}

      {a.learnings && a.learnings.length > 0 && (
        <div className="mb-12">
          <SectionHeading>What I Learned</SectionHeading>
          <BulletList items={a.learnings} />
        </div>
      )}

      {a.links && <div className="mb-12"><LinksBar links={a.links} /></div>}
    </>
  );
}

function WorkshopContent({ a }: { a: Achievement }) {
  return (
    <>
      {a.images && a.images.length > 0 && (
        <div className="mb-12"><AchievementGallery images={a.images} title={a.title} /></div>
      )}

      {a.topic && (
        <div className="mb-12">
          <SectionHeading>Topic</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.topic}</p>
        </div>
      )}

      {a.activities && a.activities.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Activities</SectionHeading>
          <BulletList items={a.activities} />
        </div>
      )}

      {a.technologies && a.technologies.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Technologies</SectionHeading>
          <TechList items={a.technologies} />
        </div>
      )}

      {a.learnings && a.learnings.length > 0 && (
        <div className="mb-12">
          <SectionHeading>What I Learned</SectionHeading>
          <BulletList items={a.learnings} />
        </div>
      )}

      {a.links && <div className="mb-12"><LinksBar links={a.links} /></div>}
    </>
  );
}

function TypeContent({ a }: { a: Achievement }) {
  switch (a.type) {
    case "hackathon":   return <HackathonContent a={a} />;
    case "competition": return <CompetitionContent a={a} />;
    case "academic":    return <AcademicContent a={a} />;
    case "research":    return <ResearchContent a={a} />;
    case "personal":    return <PersonalContent a={a} />;
    case "award":       return <AwardContent a={a} />;
    case "conference":  return <ConferenceContent a={a} />;
    case "tech-talk":   return <TechTalkContent a={a} />;
    case "bootcamp":    return <BootcampContent a={a} />;
    case "workshop":    return <WorkshopContent a={a} />;
    default:            return <HackathonContent a={a} />;
  }
}

/* ── Type label display ─────────────────────────────────────────────── */
const TYPE_LABELS: Record<string, string> = {
  hackathon:   "Hackathon",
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

/* ── Modal shell ────────────────────────────────────────────────────── */

export interface AchievementModalProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export function AchievementModal({ achievement: a, onClose }: AchievementModalProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!a) return;
    const original = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    ref.current?.focus();
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", handler);
    };
  }, [a, onClose]);

  return (
    <AnimatePresence>
      {a && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-4 md:p-6"
          role="dialog" aria-modal="true" aria-labelledby="achievement-modal-title">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal panel */}
          <motion.div
            ref={ref}
            tabIndex={-1}
            className="relative flex max-h-[90vh] w-[95vw] max-w-[1200px] flex-col overflow-hidden rounded-[2rem] border border-foreground/10 bg-card/60 shadow-[0_0_80px_hsl(var(--primary)/0.15)] outline-none backdrop-blur-xl md:w-[85vw]"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-background/50 text-muted-foreground backdrop-blur-md transition hover:bg-background hover:text-foreground md:right-6 md:top-6"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-6 py-10 md:px-12 md:py-14">
              <div className="mx-auto max-w-4xl">

                {/* Header */}
                <div className="mb-12 text-center">
                  <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    {TYPE_LABELS[a.type] ?? a.type}
                    {a.date && <span className="text-muted-foreground"> · {a.date}</span>}
                  </div>
                  <h2 id="achievement-modal-title" className="font-serif text-[2.2rem] font-light leading-[1.1] text-foreground md:text-[3.5rem]">
                    {a.title}
                  </h2>

                  {/* Meta row */}
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
                    {a.event && <span>{a.event}</span>}
                    {a.organization && <><span className="opacity-40">·</span><span>{a.organization}</span></>}
                  </div>

                  {/* Result badge */}
                  {a.result && (
                    <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-semibold text-primary">
                      {a.result}
                    </div>
                  )}
                </div>

                {/* Type-specific body */}
                <TypeContent a={a} />

              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
