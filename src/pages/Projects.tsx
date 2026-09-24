import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { ArrowRight, Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectEditorialCard } from "../components/portfolio/ProjectEditorialCard";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Projects() {
  useEffect(() => {
    document.title = "Projects | Somesh Kumar Sahoo";
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground pt-32 pb-24">
      <div className="hero-grid absolute inset-0 opacity-25 pointer-events-none" />
      <section className="relative px-5 sm:px-8 lg:px-12">
        <motion.div className="relative z-10 mx-auto max-w-7xl" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: "easeOut" }}>
          <div className="mb-16">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-primary">Portfolio</p>
            <h1 className="text-5xl font-bold leading-none text-foreground sm:text-7xl">All <span className="text-primary">Projects</span></h1>
          </div>

          <div className="grid gap-x-14 gap-y-20 lg:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectEditorialCard key={project.id} project={project} index={index} isArchive={true} />
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
