import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Moon, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const achievements = [
  {
    title: "Google AI Program",
    description: "Completed Google's intensive AI training program. Mastered foundational concepts in AI and how to integrate it into real-world products.",
    featured: true,
  },
  {
    title: "Cassini Hackathon",
    description: "Participated in an international innovation challenge focused on space technologies and applied problem-solving.",
  },
  {
    title: "Endurance Milestone",
    description: "Completed a demanding half-marathon event, reflecting discipline, consistency, and long-term commitment.",
  },
];

function AchievementNav() {
  const items = ["Home", "About", "Projects", "Skills", "Other"];

  return (
    <header className="fixed inset-x-0 top-5 z-50 px-5 sm:px-8 lg:px-12">
      <nav className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4">
        <Link to="/" aria-label="Back to home" className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/10 bg-card/75 text-foreground shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl transition hover:border-project-orange/45 hover:text-project-orange">
          <Moon className="h-4 w-4" />
        </Link>
        <div className="justify-self-center rounded-full border border-foreground/10 bg-card/75 px-4 py-2 shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl">
          <div className="flex items-center gap-8 px-2 text-xs font-medium text-muted-foreground">
            {items.map((item) => <Link key={item} to={item === "Home" ? "/" : `/#${item.toLowerCase() === "other" ? "others" : item.toLowerCase()}`} className="py-2 transition hover:text-foreground">{item}</Link>)}
          </div>
        </div>
        <Button asChild className="hidden h-12 rounded-full border border-foreground/10 bg-card/75 px-6 text-foreground shadow-[0_16px_45px_hsl(var(--background)/0.45)] backdrop-blur-xl hover:border-project-orange/35 hover:bg-card sm:inline-flex">
          <Link to="/#contact"><Calendar className="h-4 w-4" /> Book a Call</Link>
        </Button>
      </nav>
    </header>
  );
}

function CertificateMockup({ featured = false }: { featured?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-primary-foreground ${featured ? "h-full rounded-l-2xl" : "aspect-[1.02/1.12] rounded-xl"}`}>
      <div className="absolute inset-3 rounded-lg border-2 border-primary/55" />
      <div className="absolute inset-6 rounded-md border border-secondary/45" />
      <div className="absolute left-10 top-9 h-1 w-28 bg-primary/35" />
      <div className="absolute right-11 top-9 h-1 w-20 bg-secondary/35" />
      <div className="absolute inset-x-10 top-[22%] text-center">
        <p className="text-xs font-bold uppercase tracking-[0.45em] text-background/75">Certificate</p>
        <p className="mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-background/55">Achievement Recognition</p>
        <p className="mt-9 text-3xl font-medium text-primary">Somesh Kumar Sahoo</p>
      </div>
      <div className="absolute bottom-10 left-10 right-10">
        <div className="mb-7 h-px bg-background/10" />
        <div className="flex items-end justify-between text-background/80">
          <span className="text-lg font-semibold text-project-orange">Google</span>
          <span className="text-xl font-bold text-accent">AI</span>
        </div>
      </div>
      <Trophy className="absolute right-10 top-10 h-10 w-10 text-background/80" />
    </div>
  );
}

export default function Achievements() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <AchievementNav />
      <section className="relative px-5 pb-24 pt-32 sm:px-8 lg:px-12">
        <div className="hero-grid absolute inset-0 opacity-25" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,hsl(var(--project-orange)/0.13),transparent_42%)]" />
        <motion.div className="relative z-10 mx-auto max-w-[900px]" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: "easeOut" }}>
          <Link to="/" className="mb-9 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-project-orange"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
          <div className="mb-12 text-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-project-orange">Milestones & Victories</p>
            <h1 className="text-6xl font-bold leading-none text-foreground sm:text-7xl">My <span className="text-project-orange">Achievements</span></h1>
            <p className="mt-7 text-base text-muted-foreground">From code to peaks, every achievement tells a story of dedication.</p>
          </div>

          <div className="space-y-9">
            <motion.article className="grid overflow-hidden rounded-2xl border border-foreground/10 bg-card/70 shadow-[0_0_70px_hsl(var(--project-orange)/0.08)] lg:grid-cols-[1.36fr_0.9fr]" whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
              <CertificateMockup featured />
              <div className="flex min-h-[360px] flex-col justify-center p-8 sm:p-10">
                <h2 className="text-5xl font-bold leading-tight text-foreground">{achievements[0].title}</h2>
                <p className="mt-6 max-w-[330px] text-base leading-7 text-muted-foreground">{achievements[0].description}</p>
              </div>
            </motion.article>

            <div className="grid gap-8 md:grid-cols-2">
              {achievements.slice(1).map((achievement, index) => (
                <motion.article key={achievement.title} className="overflow-hidden rounded-xl border border-foreground/10 bg-card/40" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -8, scale: 1.01 }} transition={{ type: "spring", stiffness: 180, damping: 18, delay: index * 0.06 }}>
                  <CertificateMockup />
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-foreground">{achievement.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{achievement.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}