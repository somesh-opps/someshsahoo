import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Github, ExternalLink, Video, Globe, Calendar, Download, FileText, ImageOff, AlertTriangle, Maximize2, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { Achievement } from "@/lib/data";
import { AchievementGallery, resolveAchievementAsset } from "./AchievementCollage";

// Guard: pdfjs worker is already set by AchievementCollage when both are loaded.
// Setting it twice to the same value is harmless but we avoid it for clarity.
if (!pdfjs.GlobalWorkerOptions.workerSrc) {
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
  ).toString();
}

/** Thin wrapper around the shared resolver — keeps modal internals unchanged */
function resolveAchCert(filename: string) {
  return resolveAchievementAsset(filename);
}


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

function ProjectBasedContent({ a }: { a: Achievement }) {
  const p = a.project;

  const pGh = p?.github || p?.links?.github || "";
  const pDm = p?.demo || p?.links?.demo || "";
  const pVd = p?.video || p?.links?.video || "";
  
  const aGh = a.links?.github || "";
  const aDm = a.links?.demo || "";
  const aVd = a.links?.video || "";
  const aWs = a.links?.website || "";
  const aEv = a.links?.event || "";

  // Deduplicate: prefer project links.
  const finalGh = pGh || aGh;
  const finalDm = pDm || aDm;
  const finalVd = pVd || aVd;

  const hasAnyLinks = finalGh || finalDm || finalVd || aWs || aEv;
  const hasProjectLinks = finalGh || finalDm || finalVd;

  const problem = p?.problem || a.problem;
  const solution = p?.solution || a.solution;
  const role = p?.role || a.role;
  const contribution = p?.contribution || a.contributions;
  const techStack = p?.technologies || p?.techStack;
  const projectImages = [p?.image, ...(p?.gallery || [])].filter(Boolean) as string[];

  return (
    <>
      {/* Image gallery */}
      {a.images && a.images.length > 0 && (
        <div className="mb-12">
          <AchievementGallery images={a.images} title={a.title} />
        </div>
      )}

      {/* Overview */}
      {a.description && (
        <div className="mb-12">
          <SectionHeading>Overview</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">
            {a.description}
          </p>
        </div>
      )}

      {/* What I built / Project */}
      {(p?.title || (p?.description && p.description !== a.description)) && (
        <div className="mb-12">
          <SectionHeading>{a.type === "project-competition" ? "PROJECT COMPETITION" : "What I Built"}</SectionHeading>
          {p?.title && <h4 className="mb-2 text-lg font-medium text-foreground">{p.title}</h4>}
          {p?.description && p.description !== a.description && (
            <p className="font-light leading-relaxed text-muted-foreground md:text-lg">
              {p.description}
            </p>
          )}
        </div>
      )}

      {/* Problem */}
      {problem && (
        <div className="mb-12">
          <SectionHeading>Problem</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{problem}</p>
        </div>
      )}

      {/* Solution */}
      {solution && (
        <div className="mb-12">
          <SectionHeading>Solution</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{solution}</p>
        </div>
      )}

      {/* My Role */}
      {role && (
        <div className="mb-12">
          <SectionHeading>My Role</SectionHeading>
          <p className="text-sm font-medium text-foreground/90 md:text-base">{role}</p>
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

      {/* My Contribution */}
      {contribution && contribution.length > 0 && (
        <div className="mb-12">
          <SectionHeading>My Contribution</SectionHeading>
          <BulletList items={contribution} />
        </div>
      )}

      {/* Key Features */}
      {p?.features && p.features.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Key Features</SectionHeading>
          <BulletList items={p.features} />
        </div>
      )}

      {/* Tech Stack */}
      {techStack && techStack.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Tech Stack</SectionHeading>
          <TechList items={techStack} />
        </div>
      )}

      {/* Project Results */}
      {p?.results && p.results.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Project Results</SectionHeading>
          <BulletList items={p.results} />
        </div>
      )}

      {/* Project Gallery */}
      {projectImages.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Project Gallery</SectionHeading>
          <AchievementGallery images={projectImages} title={p?.title || a.title} />
        </div>
      )}

      {/* Result Badge / Fallback Result Text */}
      {a.result && (!p?.results || p.results.length === 0) && (
        <div className="mb-12">
          <SectionHeading>Result</SectionHeading>
          <p className="font-light leading-relaxed text-foreground font-medium">{a.result}</p>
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
      {hasAnyLinks && (
        <div className="mb-12">
          <SectionHeading>{hasProjectLinks ? "Project Links" : "Links"}</SectionHeading>
          <LinksBar links={{ github: finalGh, demo: finalDm, video: finalVd, website: aWs, event: aEv }} />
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

      {a.project?.description && a.project.description !== a.description && (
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
  const learningItems = a.learning || a.learnings;
  return (
    <>
      {a.images && a.images.length > 0 && (
        <div className="mb-12"><AchievementGallery images={a.images} title={a.title} /></div>
      )}

      {a.topic && a.topic.trim() !== "" && (
        <div className="mb-12">
          <SectionHeading>Topic</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.topic}</p>
        </div>
      )}

      {a.description && a.description.trim() !== "" && (
        <div className="mb-12">
          <SectionHeading>About the Conference</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">{a.description}</p>
        </div>
      )}

      {a.highlights && a.highlights.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Highlights</SectionHeading>
          <BulletList items={a.highlights} />
        </div>
      )}

      {a.skills && a.skills.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Skills</SectionHeading>
          <TechList items={a.skills} />
        </div>
      )}

      {learningItems && learningItems.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Learning</SectionHeading>
          <BulletList items={learningItems} />
        </div>
      )}

      {a.speakers && a.speakers.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Speakers</SectionHeading>
          <BulletList items={a.speakers} />
        </div>
      )}

      {a.links && <div className="mb-12"><LinksBar links={a.links} /></div>}
    </>
  );
}

function TechTalkContent({ a }: { a: Achievement }) {
  const learningItems = a.learning || a.learnings;
  return (
    <>
      {a.images && a.images.length > 0 && (
        <div className="mb-12"><AchievementGallery images={a.images} title={a.title} /></div>
      )}

      {a.topic && a.topic.trim() !== "" && (
        <div className="mb-12">
          <SectionHeading>Topic</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.topic}</p>
        </div>
      )}

      {a.description && a.description.trim() !== "" && (
        <div className="mb-12">
          <SectionHeading>About the Talk</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">{a.description}</p>
        </div>
      )}

      {a.highlights && a.highlights.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Highlights</SectionHeading>
          <BulletList items={a.highlights} />
        </div>
      )}

      {a.skills && a.skills.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Skills</SectionHeading>
          <TechList items={a.skills} />
        </div>
      )}

      {learningItems && learningItems.length > 0 && (
        <div className="mb-12">
          <SectionHeading>Learning</SectionHeading>
          <BulletList items={learningItems} />
        </div>
      )}

      {a.speaker && a.speaker.trim() !== "" && (
        <div className="mb-12">
          <SectionHeading>Speaker</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.speaker}</p>
        </div>
      )}

      {a.organizationRole && a.organizationRole.trim() !== "" && (
        <div className="mb-12">
          <SectionHeading>Organization Role</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.organizationRole}</p>
        </div>
      )}

      {a.relatedProject && a.relatedProject.trim() !== "" && (
        <div className="mb-12">
          <SectionHeading>Related Project</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.relatedProject}</p>
        </div>
      )}

      {a.achievement && a.achievement.trim() !== "" && (
        <div className="mb-12">
          <SectionHeading>Achievement</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground">{a.achievement}</p>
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

      {a.description && (
        <div className="mb-12">
          <SectionHeading>Overview</SectionHeading>
          <p className="font-light leading-relaxed text-muted-foreground md:text-lg">{a.description}</p>
        </div>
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
    case "hackathon":
    case "project-competition": return <ProjectBasedContent a={a} />;
    case "competition": return <CompetitionContent a={a} />;
    case "academic":    return <AcademicContent a={a} />;
    case "research":    return <ResearchContent a={a} />;
    case "personal":    return <PersonalContent a={a} />;
    case "award":       return <AwardContent a={a} />;
    case "conference":  return <ConferenceContent a={a} />;
    case "tech-talk":   return <TechTalkContent a={a} />;
    case "bootcamp":    return <BootcampContent a={a} />;
    case "workshop":    return <WorkshopContent a={a} />;
    default:            return <ProjectBasedContent a={a} />;
  }
}

/* ── Type label display ─────────────────────────────────────────────── */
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
                  {a.result && (() => {
                    const r = a.result.toLowerCase();
                    const isGreen = r === "winner" || r === "finalist" || r === "completed batch";
                    const styles = isGreen
                      ? "border-[hsl(var(--project-green))/0.3] bg-[hsl(var(--project-green))/0.08] text-[hsl(var(--project-green))]"
                      : "border-primary/30 bg-primary/10 text-primary";
                    return (
                      <div className={`mt-6 inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold ${styles}`}>
                        {a.result}
                      </div>
                    );
                  })()}
                </div>

                {/* Type-specific body */}
                <TypeContent a={a} />

                {/* Certificates / Evidence Section */}
                <CertificateGallery a={a} />

              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ── Certificate Viewer ────────────────────────────────────────────────── */

function PdfFitPage({ className = "", onLoadError }: { className?: string; onLoadError?: (e: Error) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [pageOriginalSize, setPageOriginalSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      if (entries[0]) {
        setDimensions({ width: entries[0].contentRect.width, height: entries[0].contentRect.height });
      }
    });
    observer.observe(containerRef.current);
    const rect = containerRef.current.getBoundingClientRect();
    setDimensions({ width: rect.width, height: rect.height });
    return () => observer.disconnect();
  }, []);

  const fitScale = (pageOriginalSize && dimensions.width > 0 && dimensions.height > 0)
    ? Math.min(dimensions.width / pageOriginalSize.width, dimensions.height / pageOriginalSize.height)
    : null;

  return (
    <div ref={containerRef} className="flex h-full w-full items-center justify-center overflow-hidden">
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

function PdfPagePreview({ url }: { url: string }) {
  const [loadError, setLoadError] = useState(false);
  if (loadError) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center text-muted-foreground w-full h-full">
        <AlertTriangle className="h-10 w-10 text-primary/40" />
        <p className="font-serif text-lg font-semibold text-foreground/50">Unable to render PDF preview</p>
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
      <PdfFitPage className="shadow-[0_30px_80px_hsl(0_0%_0%/0.5)]" onLoadError={() => setLoadError(true)} />
    </Document>
  );
}

function AchCertLightbox({
  certFilename,
  allCerts,
  onClose,
  onNavigate,
}: {
  certFilename: string;
  allCerts: string[];
  onClose: () => void;
  onNavigate: (filename: string) => void;
}) {
  const [zoom, setZoom] = useState(1);
  const currentIndex = allCerts.indexOf(certFilename);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < allCerts.length - 1;
  const asset = resolveAchCert(certFilename);

  useEffect(() => {
    setZoom(1);
  }, [certFilename]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "ArrowLeft" && hasPrev) onNavigate(allCerts[currentIndex - 1]);
      if (e.key === "ArrowRight" && hasNext) onNavigate(allCerts[currentIndex + 1]);
      if ((e.key === "+" || e.key === "=") && zoom < 3) setZoom((z) => Math.min(3, z + 0.25));
      if (e.key === "-" && zoom > 0.5) setZoom((z) => Math.max(0.5, z - 0.25));
      if (e.key === "0") setZoom(1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [certFilename, currentIndex, hasPrev, hasNext, allCerts, onClose, onNavigate, zoom]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.25 : 0.25;
    setZoom((z) => Math.min(3, Math.max(0.5, z + delta)));
  }, []);

  if (!asset) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[300] flex flex-col bg-background/95 backdrop-blur-xl"
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="relative flex shrink-0 items-center justify-between px-4 py-4 sm:px-6" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0 pr-4">
          <span className="block text-[10px] font-bold uppercase tracking-widest text-primary/80">
            Certificate / Evidence
          </span>
          <h2 className="truncate text-sm font-semibold text-foreground/90 sm:text-base">
            {asset.filename}
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <div className="hidden items-center gap-1 sm:flex">
            <button onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))} className="flex h-8 w-8 items-center justify-center rounded-full text-foreground/60 transition hover:bg-white/5 hover:text-foreground">
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="w-10 text-center text-xs tabular-nums text-foreground/40">{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom((z) => Math.min(3, z + 0.25))} className="flex h-8 w-8 items-center justify-center rounded-full text-foreground/60 transition hover:bg-white/5 hover:text-foreground">
              <ZoomIn className="h-4 w-4" />
            </button>
            {zoom !== 1 && (
              <button onClick={() => setZoom(1)} className="flex h-8 w-8 items-center justify-center rounded-full text-foreground/60 transition hover:bg-white/5 hover:text-foreground">
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <div className="mx-1 hidden h-5 w-px bg-foreground/10 sm:block" />
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/10 bg-white/5 text-foreground/70 backdrop-blur-sm transition hover:border-foreground/25 hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="relative flex-1 overflow-hidden" onWheel={handleWheel} onClick={(e) => e.stopPropagation()}>
        <motion.div className="flex h-full w-full items-center justify-center p-4 sm:p-8" animate={{ scale: zoom }} transition={{ type: "spring", bounce: 0, duration: 0.3 }}>
          {asset.type === "pdf" ? (
            <div className="h-full w-full max-w-5xl rounded-sm bg-white/5 p-2 shadow-2xl">
              <PdfPagePreview url={asset.url} />
            </div>
          ) : (
            <img src={asset.url} alt={asset.filename} className="max-h-full max-w-full rounded-md object-contain shadow-2xl" draggable={false} />
          )}
        </motion.div>
        
        {hasPrev && (
          <button onClick={(e) => { e.stopPropagation(); onNavigate(allCerts[currentIndex - 1]); }} className="absolute left-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-background/50 text-foreground/70 backdrop-blur-md transition hover:bg-background hover:text-foreground">
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}
        {hasNext && (
          <button onClick={(e) => { e.stopPropagation(); onNavigate(allCerts[currentIndex + 1]); }} className="absolute right-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-background/50 text-foreground/70 backdrop-blur-md transition hover:bg-background hover:text-foreground">
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>
      
      {/* Footer / Actions */}
      <div className="flex shrink-0 items-center justify-between border-t border-foreground/10 bg-background/50 p-4 backdrop-blur-md" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-card">
            {asset.type === "pdf" ? <FileText className="h-5 w-5 text-primary" /> : <ImageOff className="h-5 w-5 text-primary" />}
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{asset.filename}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">{asset.type}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {asset.type === "pdf" && (
            <a href={asset.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary/20">
              <ExternalLink className="h-4 w-4" /> <span className="hidden sm:inline">Open PDF</span>
            </a>
          )}
          <a href={asset.url} download={asset.filename} className="flex items-center gap-2 rounded-full border border-foreground/20 bg-card/40 px-4 py-2 text-sm font-medium text-foreground transition hover:border-foreground/40 hover:bg-card">
            <Download className="h-4 w-4" /> <span className="hidden sm:inline">Download</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function CertificateGallery({ a }: { a: Achievement }) {
  // Normalise: `certificates` is the canonical array field.
  // `certificate` is legacy and may be a string OR an array (user convenience).
  const certs: string[] = [...(a.certificates || [])];

  if (a.certificate) {
    if (Array.isArray(a.certificate)) {
      // User wrote certificate: ["a.pdf", "b.pdf"] — spread all entries
      for (const f of a.certificate) {
        if (f && !certs.includes(f)) certs.push(f);
      }
    } else if (typeof a.certificate === "string" && a.certificate.trim()) {
      // User wrote certificate: "a.pdf" — single string
      if (!certs.includes(a.certificate)) certs.push(a.certificate);
    }
  }

  const [activeCert, setActiveCert] = useState<string | null>(null);

  if (certs.length === 0) return null;

  return (
    <div className="mt-16 border-t border-foreground/10 pt-12">
      <SectionHeading>Certificate / Evidence</SectionHeading>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((certFilename) => {
          const asset = resolveAchCert(certFilename);
          if (!asset) return null;

          return (
            <button
              key={certFilename}
              onClick={() => setActiveCert(certFilename)}
              className="group relative flex aspect-[4/3] w-full flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-card/30 text-left transition hover:border-primary/30 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.5)]"
            >
              <div className="relative flex-1 overflow-hidden bg-background/50 p-4">
                {asset.type === "pdf" ? (
                  <div className="pointer-events-none h-full w-full rounded shadow-md">
                    <PdfPagePreview url={asset.url} />
                  </div>
                ) : (
                  <img src={asset.url} alt={asset.filename} className="h-full w-full object-contain" />
                )}
                <div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                    <Maximize2 className="h-5 w-5" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 border-t border-foreground/10 bg-card/60 px-4 py-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-background">
                  {asset.type === "pdf" ? <FileText className="h-4 w-4 text-muted-foreground" /> : <ImageOff className="h-4 w-4 text-muted-foreground" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-foreground/90">{asset.filename}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {activeCert && (
          <AchCertLightbox
            certFilename={activeCert}
            allCerts={certs}
            onClose={() => setActiveCert(null)}
            onNavigate={setActiveCert}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

