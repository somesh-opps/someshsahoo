import { motion } from "framer-motion";
import { ArrowLeft, Trophy, Calendar, Target } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { achievements } from "../data/achievements";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function AchievementCard({ achievement, index }: { achievement: any; index: number }) {
  const Icon = achievement.category === "Award" ? Trophy : achievement.category === "Competition" ? Target : Calendar;
  
  return (
    <motion.article 
      className={`relative overflow-hidden rounded-2xl border border-foreground/10 bg-card/40 p-8 sm:p-10 ${achievement.featured ? 'lg:col-span-2' : ''}`}
      initial={{ opacity: 0, y: 32 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }} 
      whileHover={{ y: -4, scale: 1.01 }} 
      transition={{ type: "spring", stiffness: 180, damping: 18, delay: index * 0.06 }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.05),transparent_50%)]" />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        
        <div className="mt-auto">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">{achievement.category} • {achievement.year}</p>
          <h2 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">{titleFormatter(achievement.title, achievement.event)}</h2>
          {achievement.description && (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{achievement.description}</p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function titleFormatter(title: string, event: string) {
  if (title === "Winner") {
    return <>{title} <span className="text-primary">at</span> {event}</>;
  }
  return <>{title}</>;
}

export default function Achievements() {
  useEffect(() => {
    document.title = "Achievements | Somesh Kumar Sahoo";
  }, []);

  const awards = achievements.filter(a => a.category === "Award");
  const competitions = achievements.filter(a => a.category === "Competition");
  const milestones = achievements.filter(a => a.category === "Milestone");

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground pt-32 pb-24">
      {/* Ambient light / soft golden halo starting from the VERY TOP EDGE of the viewport */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(var(--primary)/0.09),transparent_45%),radial-gradient(circle_at_85%_15%,hsl(var(--primary)/0.05),transparent_35%)]" />

      {/* Subtle grid texture starting from the VERY TOP EDGE of the viewport */}
      <div className="hero-grid absolute inset-0 opacity-25 pointer-events-none" />

      <section className="relative px-5 sm:px-8 lg:px-12">
        <motion.div className="relative z-10 mx-auto max-w-6xl" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: "easeOut" }}>
          
          <div className="mb-16 text-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-primary">Milestones & Victories</p>
            <h1 className="text-5xl font-bold leading-none text-foreground sm:text-7xl">My <span className="text-primary">Achievements</span></h1>
            <p className="mx-auto mt-7 max-w-2xl text-base text-muted-foreground">From hackathons to personal endurance, every achievement tells a story of dedication, applied intelligence, and persistence.</p>
          </div>

          <div className="space-y-16">
            
            {/* Competitions & Awards */}
            <div>
              <h2 className="text-2xl font-bold mb-8">Competitions & Awards</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {[...competitions, ...awards].map((achievement, index) => (
                  <AchievementCard key={index} achievement={achievement} index={index} />
                ))}
              </div>
            </div>

            {/* Milestones */}
            <div>
              <h2 className="text-2xl font-bold mb-8">Milestones</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {milestones.map((achievement, index) => (
                  <AchievementCard key={index} achievement={achievement} index={index} />
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </section>
    </main>
  );
}