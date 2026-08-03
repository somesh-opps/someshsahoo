import { motion } from "framer-motion";

export function DesktopMockup() {
  return (
    <motion.div className="absolute -bottom-6 -right-6 h-[72%] w-[88%] rounded-tl-xl border-[6px] border-project-surface bg-primary-foreground p-3 shadow-2xl transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1">
      <div className="flex h-6 items-center gap-2 bg-project-surface px-3">
        <span className="h-2 w-2 rounded-full bg-destructive" />
        <span className="h-2 w-2 rounded-full bg-project-orange" />
        <span className="h-2 w-2 rounded-full bg-project-green" />
      </div>
      <div className="relative aspect-[16/8.8] overflow-hidden bg-[linear-gradient(135deg,hsl(var(--muted)),hsl(var(--card)))]">
        <motion.div className="absolute inset-x-12 top-6 rounded-lg bg-background/65 p-4 text-center shadow-[0_0_35px_hsl(var(--primary)/0.2)] backdrop-blur-md" animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
          <p className="text-sm font-bold text-foreground">STEP 17/17: ROTATE <span className="text-project-green">GREEN</span> FACE CLOCKWISE</p>
          <p className="mt-1 text-[0.65rem] text-muted-foreground">Next Move: Space | Exit: Esc</p>
        </motion.div>
        <motion.div className="absolute bottom-8 left-1/2 h-36 w-36 -translate-x-1/2 rotate-45 rounded-xl border-4 border-project-surface bg-project-green shadow-2xl" animate={{ rotate: [45, 50, 45] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
          <div className="grid h-full grid-cols-3 gap-1 p-2">{Array.from({ length: 9 }).map((_, i) => <span key={i} className="rounded-sm bg-primary-foreground/85" />)}</div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function MobileMockup() {
  return (
    <div className="absolute bottom-0 left-1/2 h-[62%] w-[68%] -translate-x-1/2">
      <motion.div className="absolute bottom-0 left-0 h-[82%] w-[34%] rounded-t-3xl border-[5px] border-project-surface bg-card p-3 opacity-70" animate={{ x: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
        <div className="mb-4 h-5 w-20 rounded-full bg-project-orange/50" />
        <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-10 rounded-md bg-primary-foreground/20" />)}</div>
      </motion.div>
      <motion.div className="absolute bottom-0 left-1/2 z-10 h-full w-[42%] -translate-x-1/2 rounded-t-[2rem] border-[6px] border-project-surface bg-primary-foreground p-3 shadow-2xl" animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        <div className="absolute left-1/2 top-0 h-5 w-20 -translate-x-1/2 rounded-b-xl bg-project-surface" />
        <div className="mt-8 h-20 rounded-t-full bg-primary/35" />
        <div className="mx-auto h-20 w-24 rounded-t-full bg-project-green" />
        <div className="h-20 rounded-t-full bg-accent/60" />
      </motion.div>
      <motion.div className="absolute bottom-0 right-0 h-[82%] w-[34%] rounded-t-3xl border-[5px] border-project-surface bg-card p-3 opacity-70" animate={{ x: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
        <div className="mb-4 h-5 w-20 rounded-full bg-project-green/50" />
        <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-10 rounded-md bg-primary-foreground/20" />)}</div>
      </motion.div>
    </div>
  );
}

interface ProjectData {
  title: string;
  image?: string;
  mobileImage?: string;
  style?: string;
  [key: string]: unknown;
}

export function ProjectVisual({ project }: { project: ProjectData }) {
  switch (project.style) {
    case "mobile-desktop":
    case "desktop-mobile":
      return (
        <>
          {project.image && (
            <div className="absolute -bottom-10 -right-10 flex min-h-[200px] min-w-[280px] max-h-[90%] w-auto max-w-[95%] flex-col overflow-hidden rounded-tl-xl border-[5px] border-b-0 border-project-surface bg-project-surface shadow-2xl origin-bottom-right transition-transform duration-500 group-hover:-rotate-[4deg] group-hover:-translate-x-2 sm:-right-16">
              <div className="flex h-6 shrink-0 items-center gap-1.5 px-3">
                <span className="h-[9px] w-[9px] rounded-full bg-destructive" />
                <span className="h-[9px] w-[9px] rounded-full bg-project-orange" />
                <span className="h-[9px] w-[9px] rounded-full bg-project-green" />
              </div>
              <img 
                src={project.image} 
                alt={project.title} 
                className="h-full w-full rounded-br-sm object-contain object-right-bottom" 
              />
            </div>
          )}
          {project.mobileImage && (
            <img 
              src={project.mobileImage} 
              alt={`${project.title} Mobile`} 
              className="absolute -bottom-10 right-2 z-10 max-h-[85%] w-auto rounded-t-xl object-contain drop-shadow-2xl origin-bottom transition-transform duration-500 group-hover:rotate-[6deg] group-hover:translate-x-2" 
            />
          )}
        </>
      );
    case "desktop-only":
      return (
        <>
          {project.image && (
            <img 
              src={project.image} 
              alt={project.title} 
              className="absolute bottom-[-44px] -right-10 max-h-[90%] w-auto max-w-[95%] rounded-tl-xl object-contain object-right-bottom transition-transform duration-500 group-hover:-translate-y-6 sm:-right-16" 
            />
          )}
        </>
      );
    case "mobile-only":
      const mobileSrc = project.mobileImage || project.image;
      return (
        <>
          {mobileSrc && (
            <img 
              src={mobileSrc} 
              alt={`${project.title} Mobile`} 
              className="absolute -bottom-6 right-10 z-10 max-h-[95%] w-auto rounded-t-xl object-contain drop-shadow-2xl transition-transform duration-500 group-hover:-translate-y-6" 
            />
          )}
        </>
      );
    case "mockup-mobile":
      return <MobileMockup />;
    case "mockup-desktop":
    default:
      return <DesktopMockup />;
  }
}
