import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { ArrowRight, Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Projects() {
  useEffect(() => {
    document.title = "Projects | Somesh Kumar Sahoo";
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground pt-32 pb-24">
      <section className="relative px-5 sm:px-8 lg:px-12">
        <div className="hero-grid absolute inset-0 opacity-25" />
        
        <motion.div className="relative z-10 mx-auto max-w-7xl" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: "easeOut" }}>
          <div className="mb-16">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-primary">Portfolio</p>
            <h1 className="text-5xl font-bold leading-none text-foreground sm:text-7xl">All <span className="text-primary">Projects</span></h1>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.article 
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-card/40 hover:border-primary/30 transition-all hover:-translate-y-1"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex flex-col p-8 flex-grow">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">{project.type}</span>
                    {project.status && (
                      <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-full ${project.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-foreground/10 text-muted-foreground'}`}>
                        {project.status}
                      </span>
                    )}
                  </div>
                  
                  <h2 className="mb-3 text-2xl font-bold leading-tight">{project.title}</h2>
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="mt-auto flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 4).map(tag => (
                      <span key={tag} className="rounded-full bg-foreground/5 border border-foreground/10 px-2.5 py-1 text-[11px] font-medium text-foreground/70">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="rounded-full bg-foreground/5 border border-foreground/10 px-2.5 py-1 text-[11px] font-medium text-foreground/70">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 mt-auto pt-4 border-t border-foreground/10">
                    <Button asChild variant="ghost" className="h-9 px-3 hover:bg-primary/10 hover:text-primary">
                      <Link to={`/projects/${project.id}`}>
                        Case Study <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    
                    <div className="flex-1" />
                    
                    {project.githubUrl && project.githubUrl !== "#" && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="GitHub">
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {project.demoUrl && project.demoUrl !== "#" && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="p-2 text-muted-foreground hover:text-foreground transition-colors" aria-label="Live Demo">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
