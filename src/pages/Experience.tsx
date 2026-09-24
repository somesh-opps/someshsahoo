import { motion } from "framer-motion";
import { useEffect } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { experience } from "../data/experience";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function TimelineItem({ item, index }: { item: any, index: number }) {
  const isWork = item.type === "Work";
  const Icon = isWork ? Briefcase : GraduationCap;

  return (
    <motion.div 
      className="relative pl-8 sm:pl-32 py-6 group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden before:absolute before:left-[11px] sm:before:left-[120px] before:top-14 before:h-full before:w-[2px] before:bg-foreground/10">
        <div className="absolute left-0 sm:left-[108px] top-6 flex h-6 w-6 items-center justify-center rounded-full border-[2px] border-background bg-primary/20 ring-4 ring-background">
          <Icon className="h-3 w-3 text-primary" />
        </div>
        
        <div className="sm:absolute sm:left-0 sm:top-6 sm:w-[90px] sm:text-right">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{item.date}</span>
        </div>
        
        <div className="w-full sm:pl-8">
          <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
          <h4 className="text-sm font-semibold text-primary mt-1">{item.organization}</h4>
          
          {item.description && (
            <p className="mt-4 text-base text-muted-foreground leading-relaxed max-w-2xl">
              {item.description}
            </p>
          )}

          {item.metrics && item.metrics.length > 0 && (
            <ul className="mt-4 space-y-2">
              {item.metrics.map((metric: string, i: number) => (
                <li key={i} className="flex items-center text-sm text-foreground/80">
                  <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary/50" />
                  {metric}
                </li>
              ))}
            </ul>
          )}

          {item.skills && item.skills.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {item.skills.map((skill: string, i: number) => (
                <span key={i} className="rounded-full bg-foreground/5 border border-foreground/10 px-3 py-1 text-xs font-medium text-foreground/70">
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  useEffect(() => {
    document.title = "Experience & Education | Somesh Kumar Sahoo";
  }, []);

  const workExp = experience.filter(e => e.type === "Work");
  const eduExp = experience.filter(e => e.type === "Education");

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground pt-32 pb-24">
      <section className="relative px-5 sm:px-8 lg:px-12">
        <div className="hero-grid absolute inset-0 opacity-25" />
        
        <motion.div className="relative z-10 mx-auto max-w-4xl" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: "easeOut" }}>
          <div className="mb-16">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-primary">Journey</p>
            <h1 className="text-5xl font-bold leading-none text-foreground sm:text-7xl">Experience & <br/><span className="text-primary">Education</span></h1>
          </div>

          <div className="space-y-16">
            <div>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Briefcase className="h-6 w-6 text-primary" /> Work Experience
              </h2>
              <div className="relative">
                {workExp.map((item, index) => (
                  <TimelineItem key={item.id} item={item} index={index} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <GraduationCap className="h-6 w-6 text-primary" /> Education
              </h2>
              <div className="relative">
                {eduExp.map((item, index) => (
                  <TimelineItem key={item.id} item={item} index={index} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
