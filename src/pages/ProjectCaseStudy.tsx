import { useEffect } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getProjectBySlug, Project } from "../data";
import { ArrowLeft, Github, ExternalLink, Calendar, Layers, Activity, AlertTriangle, Lightbulb, Cpu, Database, Server, Code2, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SectionBlock({ title, icon: Icon, children }: { title: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <motion.div
      className="mb-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
        <Icon className="h-5 w-5 text-primary" /> {title}
      </h2>
      {children}
    </motion.div>
  );
}

function ArchitectureVisual({ items }: { items: string[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="flex items-start gap-3 rounded-xl border border-foreground/10 bg-card/30 p-4"
        >
          <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[11px] font-bold text-primary">
            {idx + 1}
          </span>
          <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
        </div>
      ))}
    </div>
  );
}

function TechStackGrid({ stack }: { stack: NonNullable<Project["techStack"]> }) {
  const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    "AI/ML": Cpu,
    "Hardware": Cpu,
    "Backend": Server,
    "Database": Database,
    "Frontend": Code2,
    "Data": Database,
    "Integration": Layers,
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stack.map((group) => {
        const Icon = categoryIcons[group.category] || Layers;
        return (
          <div key={group.category} className="rounded-xl border border-foreground/10 bg-card/30 p-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
              <Icon className="h-4 w-4" />
              {group.category}
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="rounded-full bg-foreground/5 border border-foreground/10 px-3 py-1 text-xs font-medium text-foreground/80">
                  {item}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ProjectCaseStudy() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Somesh Kumar Sahoo`;
    }
    return () => {
      document.title = "Somesh Kumar Sahoo — AI & Full-Stack Developer";
    };
  }, [project]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const rawGithub = project.github || project.githubUrl || "";
  const githubUrl = rawGithub.trim() !== "#" ? rawGithub.trim() : "";

  const rawDemo = project.demo || project.demoUrl || "";
  const demoUrl = rawDemo.trim() !== "#" ? rawDemo.trim() : "";

  const rawVideo = project.video || project.videoUrl || "";
  const videoUrl = rawVideo.trim() !== "#" ? rawVideo.trim() : "";

  const hasLinks = !!(githubUrl || demoUrl || videoUrl);

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground pt-32 pb-24">
      <section className="relative px-5 sm:px-8 lg:px-12">
        <div className="hero-grid absolute inset-0 opacity-25" />
        
        <motion.div className="relative z-10 mx-auto max-w-4xl" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: "easeOut" }}>
          
          <Link to="/projects" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Back to projects
          </Link>

          {/* Hero */}
          <div className="mb-12">
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-primary">{project.category || project.type}</span>
              {project.status && (
                <span className={`text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${project.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-foreground/10 text-muted-foreground'}`}>
                  {project.status}
                </span>
              )}
            </div>
            <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-6xl mb-6">{project.title}</h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {project.description || project.longDescription || project.shortDescription}
            </p>
          </div>

          {/* Meta strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-foreground/10 mb-16">
             {(project.date || project.year) && (
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase mb-2 flex items-center gap-2"><Calendar className="h-4 w-4"/> Timeline</p>
                  <p className="text-sm font-medium">{project.date || project.year}</p>
                </div>
             )}
             <div>
                <p className="text-xs font-bold text-muted-foreground uppercase mb-2 flex items-center gap-2"><Layers className="h-4 w-4"/> Role</p>
                <p className="text-sm font-medium">Lead Developer</p>
             </div>
             {githubUrl ? (
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase mb-2">Code</p>
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    Repository <Github className="h-3 w-3" />
                  </a>
                </div>
             ) : null}
             {demoUrl ? (
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase mb-2">Live</p>
                  <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    Demo <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
             ) : null}
             {videoUrl ? (
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase mb-2">Video</p>
                  <a href={videoUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    Watch Demo <Video className="h-3 w-3" />
                  </a>
                </div>
             ) : null}
          </div>

          {/* Problem */}
          {project.problem && (
            <SectionBlock title="The Problem" icon={AlertTriangle}>
              <p className="text-muted-foreground leading-relaxed text-base">{project.problem}</p>
            </SectionBlock>
          )}

          {/* Solution */}
          {project.solution && (
            <SectionBlock title="The Solution" icon={Lightbulb}>
              <p className="text-muted-foreground leading-relaxed text-base">{project.solution}</p>
            </SectionBlock>
          )}

          {/* How It Works */}
          {project.howItWorks && project.howItWorks.length > 0 && (
            <SectionBlock title="How It Works" icon={Activity}>
              <ArchitectureVisual items={project.howItWorks} />
            </SectionBlock>
          )}

          {/* Architecture */}
          {project.architecture && project.architecture.length > 0 && (
            <SectionBlock title="Architecture" icon={Layers}>
              <ArchitectureVisual items={project.architecture} />
            </SectionBlock>
          )}

          {/* Key Features & Results */}
          {project.features && project.features.length > 0 && (
            <SectionBlock title="Key Features & Results" icon={Activity}>
              <ul className="grid gap-4 sm:grid-cols-2">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start bg-card/30 border border-foreground/10 rounded-xl p-4">
                    <span className="mr-3 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span className="text-muted-foreground leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </SectionBlock>
          )}

          {/* Results */}
          {project.results && project.results.length > 0 && (
            <SectionBlock title="Results & Impact" icon={Activity}>
              <div className="grid gap-4 sm:grid-cols-2">
                {project.results.map((result, idx) => (
                  <div key={idx} className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-bold">
                      ✓
                    </span>
                    <span className="text-sm font-medium text-foreground">{result}</span>
                  </div>
                ))}
              </div>
            </SectionBlock>
          )}

          {/* Challenges */}
          {project.challenges && project.challenges.length > 0 && (
            <SectionBlock title="Challenges" icon={AlertTriangle}>
              <ul className="space-y-3">
                {project.challenges.map((challenge, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-project-orange" />
                    {challenge}
                  </li>
                ))}
              </ul>
            </SectionBlock>
          )}

          {/* Tech Stack */}
          {project.techStack && project.techStack.length > 0 ? (
            <SectionBlock title="Technical Stack" icon={Code2}>
              <TechStackGrid stack={project.techStack} />
            </SectionBlock>
          ) : (
            <div className="mb-16">
              <h2 className="text-2xl font-bold mb-6">Technologies Used</h2>
              <div className="flex flex-wrap gap-3">
                {project.tags.map(tag => (
                  <span key={tag} className="rounded-full bg-foreground/5 border border-foreground/10 px-4 py-2 text-sm font-medium text-foreground/80">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {/* Image */}
          {project.image && (
             <div className="mt-16 rounded-2xl overflow-hidden border border-foreground/10">
               <img src={project.image} alt={project.title} className="w-full h-auto object-cover" />
             </div>
          )}

          {/* Navigation */}
          <div className="mt-16 flex justify-between items-center pt-8 border-t border-foreground/10">
            <Button variant="ghost" asChild className="hover:bg-primary/10 hover:text-primary">
              <Link to="/projects">
                <ArrowLeft className="mr-2 h-4 w-4" /> All Projects
              </Link>
            </Button>
            {hasLinks && (
              <div className="flex gap-3">
                {githubUrl ? (
                  <Button variant="outline" asChild className="border-foreground/10 hover:border-primary/40">
                    <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" /> Source
                    </a>
                  </Button>
                ) : null}
                {demoUrl ? (
                  <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <a href={demoUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                    </a>
                  </Button>
                ) : null}
              </div>
            )}
          </div>

        </motion.div>
      </section>
    </main>
  );
}
