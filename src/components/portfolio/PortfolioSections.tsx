import { ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Brain, Code2, Cpu, Database, ExternalLink, Github, Link2, Linkedin, Mail, Moon, Package, Send, Server, Sparkles, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SkillSphere } from "@/components/SkillSphere";
import { Link } from "react-router-dom";
import profileImage from "../../assets/profileimage.jpeg";
import { projects as projectsData } from "../../data/projects";
import { workExperience, educationExperience } from "../../data/experience";
import { ProjectEditorialCard } from "./ProjectEditorialCard";
import { SiJavascript, SiTypescript, SiReact, SiVite, SiTailwindcss, SiFlutter, SiPython, SiMongodb, SiGit, SiDocker, SiLinux, SiVercel, SiRaspberrypi, SiEspressif, SiOllama, SiFigma, SiDart, SiGooglecloud, SiArduino, SiPytorch, SiFirebase, SiFastapi, SiOpencv } from "react-icons/si";
import { FaJava, FaAws, FaBrain, FaDatabase } from "react-icons/fa6";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const sectionTransition = { duration: 0.75, ease: "easeOut" as const };

type SkillCategory = "Frontend" | "Backend" | "Infrastructure" | "AI & IoT";

type Skill = {
  name: string;
  category: SkillCategory;
  tone: string;
  icon?: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  mark?: string;
  color?: string;
};

const skills: Skill[] = [
  // Frontend
  { name: "JavaScript", icon: SiJavascript, tone: "accent", category: "Frontend", color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, tone: "primary", category: "Frontend", color: "#3178C6" },
  { name: "ReactJS", icon: SiReact, tone: "primary", category: "Frontend", color: "#61DAFB" },
  { name: "Vite", icon: SiVite, tone: "secondary", category: "Frontend", color: "#646CFF" },
  { name: "Tailwind CSS", icon: SiTailwindcss, tone: "teal", category: "Frontend", color: "#06B6D4" },
  { name: "Figma", icon: SiFigma, tone: "primary", category: "Frontend", color: "#F24E1E" },
  { name: "Flutter", icon: SiFlutter, tone: "primary", category: "Frontend", color: "#02569B" },
  { name: "Dart", icon: SiDart, tone: "primary", category: "Frontend", color: "#0175C2" },
  // Backend
  { name: "Python", icon: SiPython, tone: "project", category: "Backend", color: "#3776AB" },
  { name: "Java", icon: FaJava, tone: "orange", category: "Backend", color: "#007396" },
  { name: "FastAPI", icon: SiFastapi, tone: "green", category: "Backend", color: "#05998B" },
  { name: "MongoDB", icon: SiMongodb, tone: "green", category: "Backend", color: "#47A248" },
  { name: "Firebase", icon: SiFirebase, tone: "muted", category: "Backend", color: "#FFCA28" },
  // Infrastructure
  { name: "Git", icon: SiGit, tone: "orange", category: "Infrastructure", color: "#F05032" },
  { name: "Docker", icon: SiDocker, tone: "primary", category: "Infrastructure", color: "#2496ED" },
  { name: "Linux", icon: SiLinux, tone: "accent", category: "Infrastructure", color: "#FCC624" },
  { name: "AWS", icon: FaAws, tone: "orange", category: "Infrastructure", color: "#FF9900" },
  { name: "Google Cloud", icon: SiGooglecloud, tone: "primary", category: "Infrastructure", color: "#4285F4" },
  { name: "Vercel", icon: SiVercel, tone: "foreground", category: "Infrastructure", color: "#FFFFFF" },
  // AI & IoT
  { name: "Raspberry Pi", icon: SiRaspberrypi, tone: "project", category: "AI & IoT", color: "#C51A4A" },
  { name: "ESP32", icon: SiEspressif, tone: "teal", category: "AI & IoT", color: "#E7352C" },
  { name: "Arduino", icon: SiArduino, tone: "teal", category: "AI & IoT", color: "#00979D" },
  { name: "PyTorch", icon: SiPytorch, tone: "orange", category: "AI & IoT", color: "#EE4C2C" },
  { name: "OpenCV", icon: SiOpencv, tone: "green", category: "AI & IoT", color: "#5C3EE8" },
  { name: "Ollama", icon: SiOllama, tone: "secondary", category: "AI & IoT", color: "#FFFFFF" },
  { name: "Local LLMs", icon: FaBrain, tone: "primary", category: "AI & IoT", color: "#A855F7" },
  { name: "RAG", icon: FaDatabase, tone: "orange", category: "AI & IoT", color: "#F97316" },
  { name: "FAISS", icon: Database, tone: "primary", category: "AI & IoT", color: "#3B82F6" },
];


function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function FloatingNav() {
  const scrollItems = useMemo(
    () => [
      { label: "About", id: "about" },
      { label: "Experience", id: "experience" },
      { label: "Skills", id: "skills" },
      { label: "Projects", id: "projects" },
      { label: "Contact", id: "contact" },
    ],
    [],
  );

  const pageLinks = [
    { label: "Work", path: "/projects" },
    { label: "Achievements", path: "/achievements" },
    { label: "Certificates", path: "/certificates" },
    { label: "Guestbook", path: "/guestbook" },
  ];

  const [activeId, setActiveId] = useState(scrollItems[0].id);
  const [showPageLinks, setShowPageLinks] = useState(false);

  useEffect(() => {
    const updateActiveFromScroll = () => {
      const triggerLine = window.scrollY + window.innerHeight * 0.33;
      let closestId = scrollItems[0].id;

      for (const item of scrollItems) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        if (section.offsetTop <= triggerLine) closestId = item.id;
      }

      setActiveId(closestId);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveFromScroll);
  }, [scrollItems]);

  return (
    <header className="fixed inset-x-0 top-6 z-50 px-5 sm:px-8 lg:px-12">
      <nav className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4">
        <button 
          aria-label="Toggle pages menu" 
          onClick={() => setShowPageLinks(!showPageLinks)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/10 bg-card/75 text-foreground shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl transition hover:border-primary/35 hover:text-primary"
        >
          <Moon className="h-5 w-5" />
        </button>

        <div className="justify-self-center overflow-x-auto rounded-full border border-foreground/10 bg-card/75 p-1.5 shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl">
          <div className="flex min-w-max items-center gap-1.5">
            {scrollItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveId(item.id);
                  scrollToSection(item.id);
                }}
                className={`relative rounded-full px-4 py-2.5 text-sm font-semibold transition hover:text-foreground ${item.id === activeId ? "text-foreground" : "text-muted-foreground"}`}
              >
                {item.id === activeId && (
                  <motion.span
                    layoutId="floating-nav-active-pill"
                    className="absolute inset-0 rounded-full bg-secondary/25"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative z-[1]">{item.label}</span>
              </button>
            ))}
            <span className="h-4 w-px bg-foreground/15 mx-1" />
            {pageLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative rounded-full px-4 py-2.5 text-sm font-semibold text-muted-foreground transition hover:text-foreground hidden lg:block"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <Button asChild className="hidden h-11 rounded-full border border-primary/20 bg-primary/10 text-primary px-6 text-sm backdrop-blur-xl hover:bg-primary/20 sm:inline-flex">
          <Link to="/resume">Resume</Link>
        </Button>
      </nav>
    </header>
  );
}

function SectionShell({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="relative px-5 py-20 sm:px-8 lg:px-12">
      <motion.div
        className="mx-auto max-w-7xl"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
        transition={sectionTransition}
      >
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.24em] text-primary">
            <Sparkles className="h-4 w-4" /> {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold leading-tight text-foreground sm:text-5xl">{title}</h2>
        </div>
        {children}
      </motion.div>
    </section>
  );
}

function HeroSection() {
  return (
    <section id="home" className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-20">
      <div className="blob-anim absolute -right-[60px] -top-[120px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,hsl(270,60%,60%),transparent_70%)] opacity-15 blur-[100px] pointer-events-none" />
      <div className="blob-anim absolute -bottom-[80px] -left-[40px] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,hsl(42,80%,55%),transparent_70%)] opacity-10 blur-[100px] pointer-events-none" style={{ animationDirection: 'alternate-reverse', animationDuration: '18s' }} />
      <div className="blob-anim absolute right-[28%] top-[45%] h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,hsl(330,80%,60%),transparent_70%)] opacity-5 blur-[100px] pointer-events-none" style={{ animationDuration: '10s' }} />
      
      <div className="hero-grid absolute inset-0 pointer-events-none" />
      
      <motion.div 
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-serif text-[clamp(110px,14vw,190px)] font-light tracking-[-0.02em] text-transparent"
        style={{ WebkitTextStroke: '1px hsl(var(--primary) / 0.055)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.4 }}
      >
        SOMESH
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_360px_1fr] lg:gap-0 lg:px-12">
        <motion.div 
          className="flex flex-col items-center text-center lg:items-end lg:pr-32 lg:text-right"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mb-4 text-[11px] uppercase tracking-[0.24em] text-primary">AI & Full-Stack Developer</span>
          <h2 className="font-serif text-[clamp(40px,4.2vw,64px)] font-light leading-[1.12] tracking-[-0.02em] text-white">
            Crafting<br/><em className="relative inline-block italic after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent,45%,#fff,55%,transparent)] after:bg-[length:250%_auto] after:bg-clip-text after:text-transparent after:content-[attr(data-text)] after:animate-shine" data-text="intelligent"><span className="bg-gradient-to-r from-primary to-[#ffedd5] bg-clip-text text-transparent">intelligent</span></em><br/>systems
          </h2>
          <div className="my-5 h-px w-[48px] bg-primary lg:ml-auto" />
          <p className="max-w-[280px] text-[15px] font-light leading-[1.8] text-muted-foreground">
            I design and build immersive web experiences and robust AI solutions — where aesthetics meet engineering.
          </p>
          <div className="mt-8 flex gap-6 border-t border-primary/10 pt-6 lg:gap-[28px]">
            <div className="text-right">
              <div className="font-serif text-[38px] leading-none text-foreground">20<span className="text-[18px] text-primary">+</span></div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Projects</div>
            </div>
            <div className="text-right">
              <div className="font-serif text-[38px] leading-none text-foreground">3<span className="text-[18px] text-primary">yr</span></div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Experience</div>
            </div>
            <div className="text-right">
              <div className="font-serif text-[38px] leading-none text-foreground">10<span className="text-[18px] text-primary">+</span></div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Tech Stack</div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="relative z-20 flex items-center justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative">
            <div className="pointer-events-none absolute -inset-[14px] rounded-[195px_195px_155px_155px] border border-primary/20">
              <div className="absolute inset-[12px] rounded-[183px_183px_143px_143px] border border-dashed border-muted/20" />
            </div>
            <motion.div 
              className="pointer-events-none absolute -inset-[26px] rounded-full border-2 border-transparent border-t-primary/60"
              animate={{ 
                rotate: [0, 110, 170, 290, 360],
                x: [0, 8, -6, 10, 0],
                y: [0, -10, 8, -6, 0],
                scale: [1, 1.05, 0.96, 1.03, 1]
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
            <div className="relative h-[430px] w-[300px] overflow-hidden rounded-[165px_165px_120px_120px] shadow-[0_0_0_1px_hsl(var(--primary)/0.12),0_28px_72px_rgba(0,0,0,0.6),inset_0_0_50px_hsl(var(--primary)/0.1)]">
              <img src={profileImage} alt="Somesh Kumar Sahoo" className="block h-full w-full object-cover object-[center_8%]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(var(--primary)/0.08)_0%,transparent_55%),linear-gradient(to_bottom,transparent_55%,hsl(var(--background)/0.6)_100%)]" />
              <div className="absolute bottom-0 left-0 right-0 z-10 px-[18px] pb-[18px] pt-[22px] text-center">
                <div className="font-serif text-[16px] font-normal tracking-[0.08em] text-foreground">Somesh Kumar</div>
                <div className="mt-[3px] text-[8px] uppercase tracking-[0.2em] text-primary">Developer</div>
              </div>
            </div>

            <motion.div 
              className="absolute -left-[138px] top-[60px] rounded border border-primary/20 bg-background-2/90 px-[13px] py-[9px] backdrop-blur-md"
              initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="mb-[2px] block text-[8px] uppercase tracking-[0.16em] text-muted-foreground">Current</span>
              <div className="text-[12px] text-foreground">B.Tech <small className="text-[9px] text-primary">3rd Yr</small></div>
            </motion.div>
            <motion.div 
              className="absolute -left-[128px] bottom-[110px] rounded border border-primary/20 bg-background-2/90 px-[13px] py-[9px] backdrop-blur-md"
              initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="mb-[2px] block text-[8px] uppercase tracking-[0.16em] text-muted-foreground">Location</span>
              <div className="text-[12px] text-foreground">India <small className="text-[9px] text-primary">Odisha</small></div>
            </motion.div>
            <motion.div 
              className="absolute -right-[132px] top-1/2 -translate-y-1/2 rounded border border-muted/20 bg-background-2/90 px-[13px] py-[9px] backdrop-blur-md"
              initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="mb-[2px] block text-[8px] uppercase tracking-[0.16em] text-muted-foreground">Focus</span>
              <div className="text-[12px] text-foreground">AI & <small className="text-[9px] text-primary">IoT</small></div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          className="flex flex-col items-center lg:items-start lg:pl-32"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="font-serif text-[clamp(54px,5.5vw,82px)] font-normal leading-[0.95] tracking-[-0.03em] text-center lg:text-left">
            <span className="block text-[#ffedd5]">Somesh</span>
            <span className="block text-transparent" style={{ WebkitTextStroke: '1.2px #ffedd5' }}>Sahoo</span>
          </div>
          <div className="mt-[32px] flex flex-wrap justify-center gap-[9px] lg:justify-start">
            <span className="cursor-default rounded-[2px] border border-muted/20 px-[13px] py-[8px] text-[11px] uppercase tracking-[0.1em] text-muted transition-all hover:border-primary/40 hover:text-foreground">React</span>
            <span className="cursor-default rounded-[2px] border border-muted/20 px-[13px] py-[8px] text-[11px] uppercase tracking-[0.1em] text-muted transition-all hover:border-primary/40 hover:text-foreground">Python</span>
            <span className="cursor-default rounded-[2px] border border-muted/20 px-[13px] py-[8px] text-[11px] uppercase tracking-[0.1em] text-muted transition-all hover:border-primary/40 hover:text-foreground">IoT</span>
            <span className="cursor-default rounded-[2px] border border-muted/20 px-[13px] py-[8px] text-[11px] uppercase tracking-[0.1em] text-muted transition-all hover:border-primary/40 hover:text-foreground">Local LLMs</span>
          </div>
          
          <div className="mt-[34px] flex flex-col gap-[14px] items-center lg:items-start">
            <button onClick={() => scrollToSection("projects")} className="inline-flex w-fit cursor-pointer items-center gap-[10px] rounded-[2px] border-none bg-primary px-[28px] py-[14px] font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-background transition-all hover:-translate-y-[2px] hover:bg-accent hover:shadow-[0_10px_30px_hsl(var(--primary)/0.25)]">
              View Work <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={() => scrollToSection("contact")} className="group inline-flex w-fit cursor-pointer items-center gap-[10px] border-none bg-transparent text-[12px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground">
              Contact Me <span className="h-px w-[24px] bg-current transition-all group-hover:w-[38px]" />
            </button>
          </div>

          <div className="mt-[38px] flex flex-col gap-[12px] border-t border-primary/10 pt-[28px] items-center lg:items-start">
            <a href="https://github.com/someshkumar" target="_blank" rel="noreferrer" className="group flex items-center gap-[10px] text-[11px] uppercase tracking-[0.16em] text-muted-foreground no-underline transition-colors hover:text-foreground">
              GitHub <span className="h-px w-[18px] bg-current transition-all group-hover:w-[28px]" />
            </a>
            <a href="https://linkedin.com/in/somesh-kumar-sahoo" target="_blank" rel="noreferrer" className="group flex items-center gap-[10px] text-[11px] uppercase tracking-[0.16em] text-muted-foreground no-underline transition-colors hover:text-foreground">
              LinkedIn <span className="h-px w-[18px] bg-current transition-all group-hover:w-[28px]" />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="fixed bottom-[28px] left-1/2 z-[100] flex -translate-x-1/2 flex-col items-center gap-[9px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <span className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">Scroll</span>
        <div className="relative h-[48px] w-px overflow-hidden bg-primary/20">
          <motion.div 
            className="absolute left-0 top-0 h-full w-full bg-primary"
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 right-12 z-20 hidden lg:flex items-center gap-4 bg-card/60 backdrop-blur-md border border-foreground/10 px-6 py-3 rounded-2xl shadow-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2.2 }}
      >
        <Trophy className="h-5 w-5 text-project-orange" />
        <span className="text-xs font-bold uppercase tracking-widest text-foreground">Won 3 Major Competitions</span>
      </motion.div>
    </section>
  );
}

function AboutSection() {
  const tags = ["Python", "TensorFlow", "Flutter", "React", "FastAPI", "ESP32", "Computer Vision", "IoT"];

  return (
    <section id="about" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-28 sm:px-12 lg:px-16">
      {/* ambient blob */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_60%,hsl(var(--neon-purple)/0.06)_0%,transparent_55%)]" />

      <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-16 lg:grid-cols-[420px_1fr] lg:gap-24">

        {/* ── Image column ── */}
        <motion.div
          className="relative mx-auto lg:mx-0"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* "About Me" chip — top-left corner */}
          <div className="absolute -left-[1px] -top-[1px] z-10 rounded-br-none rounded-tl-[7px] border border-primary/30 bg-background/90 px-[10px] py-[5px] text-[9px] uppercase tracking-[0.22em] text-primary backdrop-blur-sm">
            About Me
          </div>

          {/* Photo */}
          <img
            src={profileImage}
            alt="Somesh Kumar Sahoo"
            className="block aspect-[3/4] w-full rounded-[8px_8px_70px_8px] object-cover object-[center_10%] shadow-[0_40px_90px_rgba(0,0,0,0.55)]"
          />

          {/* Bottom-right decorative bracket */}
          <div className="pointer-events-none absolute -bottom-[20px] -right-[20px] h-[120px] w-[120px] rounded-br-[4px] border-b-2 border-r-2 border-primary/25" />
          <div className="pointer-events-none absolute -bottom-[8px] -right-[8px] h-[90px] w-[90px] rounded-br-[2px] border-b border-r border-primary/10" />
        </motion.div>

        {/* ── Text column ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-3 text-[9px] uppercase tracking-[0.28em] text-primary">
            <span className="h-px w-8 bg-primary" />
            Who I Am
          </div>

          {/* Headline */}
          <h2 className="mb-7 font-serif text-[clamp(38px,4.2vw,62px)] font-light leading-[1.08] tracking-[-0.025em] text-white">
            A developer<br />
            with a <em className="italic text-primary">designer's</em><br />
            eye
          </h2>

          {/* Body */}
          <p className="mb-4 text-[14px] font-light leading-[1.9] text-muted-foreground">
            I'm an AI & Full-Stack Developer based in India, focused on building intelligent systems that bridge the gap between AI, IoT, and practical applications. From edge devices to cloud backends, I turn complex engineering challenges into working solutions.
          </p>
          <p className="mb-4 text-[14px] font-light leading-[1.9] text-muted-foreground">
            Currently pursuing B.Tech in Computer Science at IEM Kolkata, I've built tamper-resistant attendance systems, space weather monitoring tools, and AI-powered farming assistants.
          </p>

          {/* Tags */}
          <div className="mt-8 flex flex-wrap gap-[7px]">
            {tags.map((tag) => (
              <span
                key={tag}
                className="cursor-default rounded-[2px] border border-foreground/10 px-[12px] py-[6px] text-[9px] uppercase tracking-[0.14em] text-muted-foreground transition-all hover:border-primary/50 hover:text-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12">
      <div className="hero-grid absolute inset-0 opacity-30 pointer-events-none" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.06),transparent_70%)] blur-[120px]" />

      <motion.div
        className="relative z-10 mx-auto max-w-7xl"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        transition={sectionTransition}
      >
        <div className="mb-16 max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary sm:text-sm">
            <Sparkles className="h-4 w-4" /> JOURNEY
          </p>
          <h2 className="font-serif text-[clamp(32px,3.8vw,54px)] font-light leading-[1.12] tracking-[-0.025em] text-white">
            Experience &{" "}
            <em
              className="relative inline-block italic after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent,45%,#fff,55%,transparent)] after:bg-[length:250%_auto] after:bg-clip-text after:text-transparent after:content-[attr(data-text)] after:animate-shine"
              data-text="Education"
            >
              <span className="bg-gradient-to-r from-primary to-[#ffedd5] bg-clip-text text-transparent">
                Education
              </span>
            </em>
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg font-light leading-relaxed">
            A timeline of the work, research, and learning that shaped how I build.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] font-semibold text-primary/90">
              <span className="h-px w-6 bg-primary/60" />
              <span>Work & Research</span>
            </div>

            {workExperience.map((work) => (
              <motion.div
                key={work.id}
                className="group relative overflow-hidden rounded-2xl border border-foreground/10 bg-card/30 p-7 sm:p-9 backdrop-blur-md transition-all duration-300 hover:border-primary/35 hover:bg-card/45 hover:shadow-[0_16px_48px_hsl(var(--primary)/0.08)]"
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-wide">
                      {work.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 text-sm">
                      <span className="font-semibold text-primary">{work.organization}</span>
                      <span className="text-muted-foreground/60">•</span>
                      <span className="text-muted-foreground font-light">{work.department}</span>
                    </div>
                    <p className="text-xs text-muted-foreground/80 mt-0.5">{work.university}</p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-auto rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary whitespace-nowrap">
                    {work.period}
                  </span>
                </div>

                <div className="my-6 h-px w-full bg-foreground/10" />

                <ul className="space-y-3.5 mb-8">
                  {work.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm font-light leading-relaxed text-muted-foreground">
                      <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70 ring-4 ring-primary/15" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-foreground/10 pt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70 mb-3">
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {work.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-md border border-foreground/10 bg-background/50 px-3 py-1 text-xs font-medium text-foreground/80 transition-all hover:border-primary/40 hover:text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] font-semibold text-primary/90">
              <span className="h-px w-6 bg-primary/60" />
              <span>Academic Foundation</span>
            </div>

            <div className="relative pl-7 sm:pl-9 space-y-8 before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-primary/60 before:via-primary/30 before:to-primary/10">
              {educationExperience.map((edu, idx) => {
                const isCurrent = !!edu.status;
                return (
                  <motion.div
                    key={edu.id}
                    className="relative group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.12 }}
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  >
                    <div
                      className={`absolute -left-[27px] sm:-left-[35px] top-2 flex h-6 w-6 items-center justify-center rounded-full border bg-background transition-all duration-300 ${
                        isCurrent
                          ? "border-primary/60 bg-primary/20 ring-4 ring-primary/15 text-primary shadow-[0_0_12px_hsl(var(--primary)/0.4)]"
                          : "border-foreground/20 text-muted-foreground group-hover:border-primary/40 group-hover:text-primary"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isCurrent ? "bg-primary animate-pulse" : "bg-muted-foreground/60 group-hover:bg-primary"
                        }`}
                      />
                    </div>

                    <div
                      className={`rounded-2xl border p-6 backdrop-blur-md transition-all duration-300 ${
                        isCurrent
                          ? "border-primary/25 bg-card/40 hover:border-primary/45 hover:bg-card/55 shadow-[0_8px_30px_hsl(var(--primary)/0.06)]"
                          : "border-foreground/10 bg-card/25 hover:border-foreground/20 hover:bg-card/40"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                        <h4 className="text-base sm:text-lg font-semibold text-white">
                          {edu.degree}
                        </h4>
                        <span className="text-xs font-semibold text-primary/90 whitespace-nowrap">
                          {edu.period}
                        </span>
                      </div>

                      <p className="text-xs font-light text-muted-foreground mb-3">
                        {edu.institution}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-foreground/10">
                        {edu.status && (
                          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                            {edu.status}
                          </span>
                        )}
                        <span className="inline-flex items-center rounded-md border border-foreground/10 bg-card/60 px-2.5 py-0.5 text-xs font-medium text-foreground">
                          {edu.grade}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12">
      <div className="hero-grid absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          className="mb-8 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          transition={sectionTransition}
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-primary sm:text-sm">Tech Stack</p>
          <h2 className="font-serif text-[clamp(38px,4.2vw,62px)] font-light leading-[1.08] tracking-[-0.025em] text-white">
            My <em className="relative inline-block italic after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent,45%,#fff,55%,transparent)] after:bg-[length:250%_auto] after:bg-clip-text after:text-transparent after:content-[attr(data-text)] after:animate-shine" data-text="Skills"><span className="bg-gradient-to-r from-primary to-[#ffedd5] bg-clip-text text-transparent">Skills</span></em>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">Drag to rotate · Hover to explore</p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={sectionTransition}
        >
          <SkillSphere skills={skills} />
        </motion.div>

        {/* Engineering Focus */}
        <motion.div 
          className="mt-20 border-t border-foreground/10 pt-16 max-w-4xl mx-auto"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="text-center mb-10">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-primary mb-2">Engineering Focus</h3>
            <p className="text-muted-foreground">My expertise crosses the boundaries between intelligence, hardware, and user experience.</p>
          </div>
          
          <div className="relative flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-foreground/10 hidden md:block -translate-y-1/2" />
            
            {[
              { label: "AI / ML", icon: Brain },
              { label: "IoT / Edge AI", icon: Cpu },
              { label: "Backend Systems", icon: Server },
              { label: "Applications", icon: Package }
            ].map((focus, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center group">
                <div className="h-16 w-16 rounded-2xl bg-card/80 border border-foreground/10 flex items-center justify-center mb-4 transition-all group-hover:border-primary/50 group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.2)]">
                  <focus.icon className="h-7 w-7 text-primary" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-foreground">{focus.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}


const projectColorMap: Record<string, string> = {
  green: "hsl(var(--project-green))",
  orange: "hsl(var(--project-orange))",
  blue: "#1ca0f2",   // Matches the beautiful sky blue from the screenshot
  yellow: "#eab308", // A nice matching yellow
  red: "#ef4444",    // A nice matching red
  purple: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))" // Matches the new theme gradient
};

function ProjectsSection() {
  const displayedProjects = projectsData.filter(p => p.featured).slice(0, 4);

  return (
    <section id="projects" className="relative overflow-hidden px-5 pb-24 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pb-28 lg:pt-20">
      <div className="hero-grid absolute inset-0 opacity-40" />

      <motion.div
        className="relative z-10 mx-auto max-w-7xl"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
        transition={sectionTransition}
      >
        <div className="mx-auto mb-20 max-w-5xl text-center lg:mb-24">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-primary sm:text-sm">Portfolio</p>
          <h2 className="font-serif text-[clamp(38px,4.2vw,62px)] font-light leading-[1.08] tracking-[-0.025em] text-white">
            <span className="text-foreground">Featured</span>{" "}
            <em className="relative inline-block italic after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent,45%,#fff,55%,transparent)] after:bg-[length:250%_auto] after:bg-clip-text after:text-transparent after:content-[attr(data-text)] after:animate-shine" data-text="Projects"><span className="bg-gradient-to-r from-primary to-[#ffedd5] bg-clip-text text-transparent">Projects</span></em>
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-xs text-muted-foreground sm:text-[1.3rem] sm:leading-8">
            A curated selection of projects that made me confident in building software.
          </p>
        </div>

        <div className="grid gap-x-14 gap-y-20 lg:grid-cols-2">
        {displayedProjects.map((project, index) => {
          const isLastAndOdd = index === displayedProjects.length - 1 && displayedProjects.length % 2 !== 0;

          return (
            <div key={project.title} className={isLastAndOdd ? "lg:col-span-2" : ""}>
              <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} transition={{ ...sectionTransition, delay: index * 0.06 }}>
                <ProjectEditorialCard project={project} index={index} />
              </motion.div>
            </div>
          );
        })}
        </div>

        <motion.div 
          className="mt-16 flex justify-center lg:mt-20"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Button
            variant="outline"
            size="lg"
            asChild
            className="h-12 min-w-[160px] rounded-full border-primary/20 bg-background/50 backdrop-blur hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
          >
            <Link to="/projects">
              <span className="text-sm font-semibold tracking-wide">View All Projects</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}

function ContactField({ placeholder, name, type = "text", multiline = false }: { placeholder: string; name: string; type?: string; multiline?: boolean }) {
  const fieldClass = "w-full rounded-xl border border-input bg-card/35 px-4 py-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15";
  return (
    <label className="block">
      <span className="sr-only">{placeholder}</span>
      {multiline ? <textarea required name={name} placeholder={placeholder} rows={5} maxLength={1000} className={`${fieldClass} min-h-[134px] resize-none`} /> : <input required name={name} type={type} placeholder={placeholder} maxLength={type === "email" ? 255 : 100} className="h-[54px] w-full rounded-xl border border-input bg-card/35 px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15" />}
    </label>
  );
}

function OthersSection() {
  const resources = [
    { title: "Guestbook", description: "Leave your mark and see what others have to say", label: "Explore →", icon: BookOpen, tone: "primary", href: "/guestbook" },
    { title: "Achievements", description: "Milestones and accomplishments", label: "Explore →", icon: Trophy, tone: "orange", href: "/achievements" },
    { title: "Certifications", description: "Validated skills for a competitive edge", label: "Explore →", icon: Link2, tone: "primary", href: "/certificates" },
  ];

  return (
    <section id="others" className="relative overflow-hidden px-5 py-28 sm:px-8 lg:px-12">
      <div className="hero-grid absolute inset-0 opacity-55" />
      <motion.div className="relative z-10 mx-auto max-w-[1150px]" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} transition={sectionTransition}>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-primary sm:text-sm">Resources</p>
          <h2 className="font-serif text-[clamp(38px,4.2vw,62px)] font-light leading-[1.08] tracking-[-0.025em] text-white">
            More to{" "}
            <em className="relative inline-block italic after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent,45%,#fff,55%,transparent)] after:bg-[length:250%_auto] after:bg-clip-text after:text-transparent after:content-[attr(data-text)] after:animate-shine" data-text="Explore"><span className="bg-gradient-to-r from-primary to-[#ffedd5] bg-clip-text text-transparent">Explore</span></em>
          </h2>
          <p className="mt-7 text-lg text-muted-foreground">Check out these additional resources and connect with me</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {resources.map(({ title, description, label, icon: Icon, tone, href }, index) => {
            const toneClasses = tone === "orange" ? "border-project-orange text-project-orange hover:border-project-orange/80" : tone === "primary" ? "border-primary text-primary hover:border-primary/80" : "border-secondary text-secondary hover:border-secondary/80";
            
            const isInternal = href.startsWith("/");
            const MotionLink = isInternal ? motion.create(Link) : motion.a;

            return (
              <MotionLink
                key={title}
                {...(isInternal ? { to: href } : { href: href })}
                className="group flex min-h-[304px] flex-col items-center justify-center rounded-3xl border border-foreground/10 bg-card/20 px-8 text-center backdrop-blur-sm transition hover:bg-card/35"
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ y: -12, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 180, damping: 18, delay: index * 0.05 }}
              >
                <span className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border-2 bg-background/30 transition group-hover:shadow-[0_0_34px_currentColor] ${toneClasses}`}>
                  <Icon className="h-8 w-8" />
                </span>
                <h3 className={`text-4xl font-bold leading-tight ${toneClasses.split(" ").slice(1, 2).join(" ")}`}>{title}</h3>
                <p className="mt-3 max-w-[260px] text-xl leading-8 text-muted-foreground">{description}</p>
                <span className={`mt-8 text-sm font-semibold ${toneClasses.split(" ").slice(1, 2).join(" ")}`}>{label}</span>
              </MotionLink>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

function ContactSection() {
  // TODO: Replace placeholder URLs with actual GitHub, LinkedIn, and email
  const contactLinks = [
    { label: "GitHub", value: "@someshkumar", href: "https://github.com/someshkumar", icon: Github },
    { label: "LinkedIn", value: "somesh-kumar-sahoo", href: "https://linkedin.com/in/somesh-kumar-sahoo", icon: Linkedin },
    { label: "Email", value: "someshkumarsahoo@example.com", href: "mailto:someshkumarsahoo@example.com", icon: Mail },
  ];

  return (
    <section id="contact" className="relative overflow-hidden px-5 pb-0 pt-20 sm:px-8 lg:px-12">
      <motion.div className="mx-auto max-w-[1100px]" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.16 }} transition={sectionTransition}>
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-primary sm:text-sm">Get In Touch</p>
          <h2 className="font-serif text-[clamp(38px,4.2vw,62px)] font-light leading-[1.08] tracking-[-0.025em] text-white">
            Let's Build{" "}
            <em className="relative inline-block italic after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent,45%,#fff,55%,transparent)] after:bg-[length:250%_auto] after:bg-clip-text after:text-transparent after:content-[attr(data-text)] after:animate-shine" data-text="Something"><span className="bg-gradient-to-r from-primary to-[#ffedd5] bg-clip-text text-transparent">Something</span></em>
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-base leading-7 text-muted-foreground">Have a project idea, collaboration, or just want to say hello? I'd love to hear from you.</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 max-w-4xl mx-auto">
          <div className="space-y-4">
            {contactLinks.map(({ label, value, href, icon: Icon }) => (
              <a key={label} href={href} className="flex min-h-[74px] items-center gap-4 rounded-xl border border-foreground/10 bg-card/35 px-5 transition hover:border-primary/35 hover:bg-card/55" aria-label={label}>
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                <span>
                  <span className="block font-semibold text-foreground">{label}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{value}</span>
                </span>
              </a>
            ))}
          </div>

          <div className="rounded-xl border border-foreground/10 bg-card/35 p-8 shadow-[0_0_60px_hsl(var(--primary)/0.06)] flex flex-col items-center justify-center text-center">
            <Mail className="h-12 w-12 text-primary mb-6" />
            <h3 className="text-2xl font-bold mb-3">Drop me an email</h3>
            <p className="text-muted-foreground mb-8">Currently exploring internship and project collaboration opportunities in AI, IoT, and full-stack development. I usually respond within 24 hours.</p>
            {/* TODO: Replace with actual email address */}
            <Button asChild className="h-[52px] w-full rounded-xl bg-gradient-to-r from-primary to-secondary text-base font-semibold text-primary-foreground shadow-[0_12px_30px_hsl(var(--primary)/0.22)] hover:opacity-95">
              <a href="mailto:someshkumarsahoo@example.com">
                <Send className="mr-2 h-4 w-4" /> Open Mail Client
              </a>
            </Button>
          </div>
        </div>
      </motion.div>
      <footer className="mt-24 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-sm text-muted-foreground sm:flex-row">
          <p>© 2026 Somesh Kumar Sahoo. Crafted with precision.</p>
          <div className="flex items-center gap-7">
            {contactLinks.map(({ label, href, icon: Icon }) => <a key={label} aria-label={label} href={href} className="transition hover:text-primary"><Icon className="h-4 w-4" /></a>)}
          </div>
        </div>
      </footer>
    </section>
  );
}

function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (isTouchDevice || prefersReducedMotion) return;

    let dotX = window.innerWidth / 2;
    let dotY = window.innerHeight / 2;
    let ringX = dotX;
    let ringY = dotY;
    let requestRef: number;
    
    const onMouseMove = (e: MouseEvent) => {
      dotX = e.clientX;
      dotY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
      }
    };

    const animateRing = () => {
      ringX += (dotX - ringX) * 0.15;
      ringY += (dotY - ringY) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      requestRef = requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", onMouseMove);
    requestRef = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(requestRef);
    };
  }, []);

  return (
    <div className="pointer-events-none hidden sm:block">
      <div 
        ref={dotRef} 
        className="fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-primary"
        style={{ transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)" }}
      />
      <div 
        ref={ringRef} 
        className="fixed left-0 top-0 z-[9998] h-[36px] w-[36px] rounded-full border-[1.5px] border-primary/50"
        style={{ transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)" }}
      />
    </div>
  );
}

export function PortfolioPage() {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      setTimeout(() => {
        scrollToSection(id);
      }, 150);
    }
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <CustomCursor />
      <FloatingNav />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <OthersSection />
      <ContactSection />
    </main>
  );
}