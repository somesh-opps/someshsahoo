import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, Video } from "lucide-react";
import { Project } from "@/lib/data";

export interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    
    window.addEventListener("keydown", handleKeyDown);
    modalRef.current?.focus();
    
    return () => {
      document.body.style.overflow = originalStyle;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-4 md:p-6" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <motion.div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            className="relative flex max-h-[90vh] w-[95vw] max-w-[1400px] flex-col overflow-hidden rounded-[2rem] border border-foreground/10 bg-card/60 shadow-[0_0_80px_hsl(var(--primary)/0.15)] outline-none backdrop-blur-xl md:w-[85vw]"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-background/50 text-muted-foreground backdrop-blur-md transition-colors hover:bg-background hover:text-foreground md:right-6 md:top-6"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex-1 overflow-y-auto px-6 py-10 md:px-12 md:py-14">
              
              <div className="mx-auto max-w-4xl">
                <div className="mb-10 text-center">
                  <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    {project.category || project.type} {project.year && <span className="text-muted-foreground">· {project.year}</span>}
                  </div>
                  <h2 id="modal-title" className="font-serif text-[2.5rem] font-light leading-[1.1] text-foreground md:text-[4rem]">
                    {project.title}
                  </h2>
                  {project.role && (
                    <div className="mt-8">
                      <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">My Role</h3>
                      <p className="text-sm font-medium text-foreground/90 md:text-base">{project.role}</p>
                    </div>
                  )}
                </div>

                <div className="mb-16">
                  {project.gallery && project.gallery.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {project.gallery.map((img: string, i: number) => (
                        <div key={i} className="overflow-hidden rounded-2xl border border-foreground/10 bg-card/30">
                          <img src={img} alt={`${project.title} screenshot ${i + 1}`} className="h-auto w-full object-cover" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-[2rem] border border-foreground/10 bg-card/30 shadow-2xl">
                      <img src={project.image || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80"} alt={project.title} className="w-full h-auto object-cover" />
                    </div>
                  )}
                </div>

                {project.description && (
                  <div className="mb-16">
                    <h3 className="mb-6 font-serif text-2xl text-foreground">Overview</h3>
                    <p className="font-light leading-relaxed text-muted-foreground md:text-lg whitespace-pre-line">
                      {project.description}
                    </p>
                  </div>
                )}

                {(project.problem || project.solution) && (
                  <div className="mb-16 grid gap-10 md:grid-cols-2">
                    {project.problem && (
                      <div>
                        <h3 className="mb-4 font-serif text-2xl text-foreground">Problem</h3>
                        <p className="font-light leading-relaxed text-muted-foreground">{project.problem}</p>
                      </div>
                    )}
                    {project.solution && (
                      <div>
                        <h3 className="mb-4 font-serif text-2xl text-foreground">Solution</h3>
                        <p className="font-light leading-relaxed text-muted-foreground">{project.solution}</p>
                      </div>
                    )}
                  </div>
                )}

                {project.features && project.features.length > 0 && (
                  <div className="mb-16">
                    <h3 className="mb-6 font-serif text-2xl text-foreground">Key Features</h3>
                    <ul className="grid gap-4 sm:grid-cols-2">
                      {project.features.map((feature: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 rounded-xl border border-foreground/5 bg-card/20 p-4">
                          <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span className="text-sm font-light text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.techStack && project.techStack.length > 0 && (
                  <div className="mb-16">
                    <h3 className="mb-6 font-serif text-2xl text-foreground">Technical Stack</h3>
                    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                      {project.techStack.map((stack: any, i: number) => (
                        <div key={i}>
                          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">{stack.category}</h4>
                          <div className="flex flex-wrap gap-2">
                            {stack.items.map((item: string, j: number) => (
                              <span key={j} className="rounded-md border border-foreground/10 bg-background/50 px-2.5 py-1 text-xs font-medium text-foreground/80">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.results && project.results.length > 0 && (
                  <div className="mb-16">
                    <h3 className="mb-6 font-serif text-2xl text-foreground">Results / Metrics</h3>
                    <ul className="space-y-3">
                      {project.results.map((result: string, i: number) => (
                        <li key={i} className="flex items-center gap-3 border-b border-foreground/5 pb-3 last:border-0 last:pb-0">
                          <span className="text-xl text-primary/70">✓</span>
                          <span className="text-sm font-light text-muted-foreground">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.contributions && project.contributions.length > 0 && (
                  <div className="mb-16">
                    <h3 className="mb-6 font-serif text-2xl text-foreground">My Contributions</h3>
                    <ul className="grid gap-4 sm:grid-cols-2">
                      {project.contributions.map((contribution: string, i: number) => (
                        <li key={i} className="flex items-start gap-3 rounded-xl border border-foreground/5 bg-card/20 p-4">
                          <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span className="text-sm font-light leading-relaxed text-muted-foreground">{contribution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(project.github || project.demo || project.video) && (
                  <div className="mt-16 flex flex-wrap justify-center gap-4 border-t border-foreground/10 pt-10">
                    {project.demo && project.demo.trim() !== "#" && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_20px_hsl(var(--primary)/0.3)]">
                        <ExternalLink className="h-4 w-4" /> Live Demo
                      </a>
                    )}
                    {project.github && project.github.trim() !== "#" && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-foreground/20 bg-card/40 px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-foreground/40 hover:bg-card">
                        <Github className="h-4 w-4" /> Source Code
                      </a>
                    )}
                    {project.video && project.video.trim() !== "#" && (
                      <a href={project.video} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-foreground/20 bg-card/40 px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-foreground/40 hover:bg-card">
                        <Video className="h-4 w-4" /> Watch Video
                      </a>
                    )}
                  </div>
                )}

              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
