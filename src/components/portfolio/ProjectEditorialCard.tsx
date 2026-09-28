import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Github, ExternalLink } from "lucide-react";
import { Project } from "@/lib/data";

export interface ProjectEditorialCardProps {
  project: Project;
  index: number;
  isArchive?: boolean;
  onClick?: (project: Project) => void;
}

export function ProjectEditorialCard({ project, index, isArchive = false, onClick }: ProjectEditorialCardProps) {
  const defaultImage = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80";
  const imageSrc = project.image || defaultImage;

  const rawGithub = project.github || project.githubUrl || "";
  const githubUrl = rawGithub.trim() !== "#" ? rawGithub.trim() : "";

  const rawDemo = project.demo || project.demoUrl || "";
  const demoUrl = rawDemo.trim() !== "#" ? rawDemo.trim() : "";

  const slug = project.slug || project.id;
  const categoryLabel = project.category || project.type || "Project";
  const tags = project.technologies || project.tags || [];

  return (
    <motion.article 
      className="group mx-auto w-full max-w-[34rem] flex flex-col"
      initial={isArchive ? { opacity: 0, y: 32 } : undefined}
      whileInView={isArchive ? { opacity: 1, y: 0 } : undefined}
      viewport={isArchive ? { once: true, amount: 0.1 } : undefined}
      transition={isArchive ? { duration: 0.6, delay: index * 0.1, ease: "easeOut" } : undefined}
    >
      <button onClick={() => onClick?.(project)} className="flex flex-col flex-1 text-left w-full outline-none">
        <div className="mb-4 flex w-full items-center justify-between">
          <div className="flex items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            <span>{String(project.order || index + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-foreground/15" />
            <span>{categoryLabel}</span>
          </div>
          
          {/* External links - ONLY render when URL exists */}
          <div className="flex shrink-0 gap-2 text-muted-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-20">
            {githubUrl ? (
              <a onClick={(e) => e.stopPropagation()} aria-label={`${project.title} GitHub`} href={githubUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-card/60 p-2 transition hover:bg-card hover:text-primary">
                <Github className="h-4 w-4" />
              </a>
            ) : null}
            {demoUrl ? (
              <a onClick={(e) => e.stopPropagation()} aria-label={`${project.title} Live Demo`} href={demoUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-card/60 p-2 transition hover:bg-card hover:text-primary">
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>

        <h3 className="mb-6 font-serif text-[2.2rem] font-light leading-none text-foreground sm:text-[2.6rem] transition-colors group-hover:text-primary">
          {project.title}
        </h3>

        <div className="relative aspect-[1.4/1] overflow-hidden rounded-[1.2rem] border border-foreground/10 bg-card/20 shadow-lg transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
          <img 
            src={imageSrc} 
            alt={`${project.title} Preview`} 
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" 
          />
          <div className="pointer-events-none absolute inset-0 rounded-[1.2rem] border border-foreground/5" />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag: string) => (
            <span 
              key={tag} 
              className="rounded-full border border-foreground/10 bg-card/40 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider text-muted-foreground transition-colors group-hover:border-foreground/20 group-hover:text-foreground/90"
            >
              {tag}
            </span>
          ))}
        </div>
      </button>
    </motion.article>
  );
}
