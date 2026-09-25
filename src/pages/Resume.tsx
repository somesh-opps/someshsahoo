import { useEffect } from "react";
import { motion } from "framer-motion";
import { Download, Mail, Github, Linkedin, Briefcase, GraduationCap, Award, Code2, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { achievements } from "../data/achievements";
import { certificates } from "../data/certificates";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Resume() {
  useEffect(() => {
    document.title = "Resume | Somesh Kumar Sahoo";
  }, []);

  const workExp = experience.filter(e => e.type === "Work");
  const eduExp = experience.filter(e => e.type === "Education");

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground pt-32 pb-24">
      <section className="relative px-5 sm:px-8 lg:px-12">
        <div className="hero-grid absolute inset-0 opacity-25" />
        
        <motion.div className="relative z-10 mx-auto max-w-4xl bg-card/50 border border-foreground/10 rounded-2xl p-6 sm:p-12 shadow-2xl" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: "easeOut" }}>
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b border-foreground/10 pb-10 mb-10">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-2">Somesh Kumar Sahoo</h1>
              <p className="text-xl text-primary font-medium">AI & Full-Stack Developer</p>
              
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <a href="mailto:somesh@example.com" className="flex items-center gap-1.5 hover:text-primary transition-colors"><Mail className="h-4 w-4"/> Email</a>
                <a href="#" className="flex items-center gap-1.5 hover:text-primary transition-colors"><Github className="h-4 w-4"/> GitHub</a>
                <a href="#" className="flex items-center gap-1.5 hover:text-primary transition-colors"><Linkedin className="h-4 w-4"/> LinkedIn</a>
                <span className="flex items-center gap-1.5"><Globe2 className="h-4 w-4"/> India</span>
              </div>
            </div>
            
            <Button className="shrink-0 rounded-xl" asChild>
              <a href="/Somesh_Kumar_Sahoo_Resume.pdf" target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4" /> Download PDF
              </a>
            </Button>
          </div>

          {/* Profile */}
          <div className="mb-12">
            <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-4 flex items-center gap-2"><Briefcase className="h-5 w-5"/> Profile</h2>
            <p className="text-muted-foreground leading-relaxed">
              An AI & Full-Stack Developer focused on building intelligent systems. Experienced in Artificial Intelligence, Machine Learning, Computer Vision, IoT, Edge AI, Backend Development, and Embedded Systems. Proven ability to create tamper-resistant systems and AI-powered applications from edge devices to the cloud.
            </p>
          </div>

          <div className="grid md:grid-cols-[1fr_250px] gap-12">
            
            {/* Main Column */}
            <div className="space-y-12">
              
              {/* Experience */}
              <div>
                <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2"><Briefcase className="h-5 w-5"/> Experience</h2>
                <div className="space-y-8">
                  {workExp.map(item => (
                    <div key={item.id}>
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-bold text-lg">{item.title}</h3>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">{item.date}</span>
                      </div>
                      <p className="text-primary font-medium text-sm mb-3">{item.organization}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-2">{item.description}</p>
                      {item.metrics && item.metrics.length > 0 && (
                         <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-2">
                           {item.metrics.map((m, i) => <li key={i}>{m}</li>)}
                         </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2"><Code2 className="h-5 w-5"/> Featured Projects</h2>
                <div className="space-y-8">
                  {projects.filter(p => p.status === 'Active' || p.id === 'tamper-resistant-smart-attendance').slice(0, 3).map(project => (
                    <div key={project.id}>
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-bold text-lg">{project.title}</h3>
                        {project.date && <span className="text-xs text-muted-foreground whitespace-nowrap">{project.date}</span>}
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-2">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {project.tags.slice(0, 5).map(tag => (
                          <span key={tag} className="text-[10px] font-semibold bg-foreground/5 px-2 py-0.5 rounded text-muted-foreground">{tag}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-12">
              
              {/* Education */}
              <div>
                <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2"><GraduationCap className="h-5 w-5"/> Education</h2>
                <div className="space-y-6">
                  {eduExp.slice(0, 2).map(item => (
                    <div key={item.id}>
                      <h3 className="font-bold text-sm">{item.title}</h3>
                      <p className="text-muted-foreground text-xs my-1">{item.organization}</p>
                      <p className="text-xs font-medium text-primary">{item.date} • {item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6">Skills</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-bold uppercase text-muted-foreground mb-2">AI / ML</h3>
                    <p className="text-sm">TensorFlow, PyTorch, Keras, Scikit-learn, DeepFace, OpenCV</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase text-muted-foreground mb-2">Languages</h3>
                    <p className="text-sm">Python, C, Java, JavaScript, Dart</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase text-muted-foreground mb-2">Frameworks</h3>
                    <p className="text-sm">React, Flutter, FastAPI, Flask</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase text-muted-foreground mb-2">IoT & Hardware</h3>
                    <p className="text-sm">ESP32, Raspberry Pi, Arduino, BLE, MQTT</p>
                  </div>
                </div>
              </div>

              {/* Awards */}
              <div>
                <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2"><Award className="h-5 w-5"/> Awards</h2>
                <ul className="space-y-3">
                  {achievements.filter(a => a.featured).slice(0,3).map((a, i) => (
                    <li key={i} className="text-sm">
                      <span className="font-semibold">{a.title}</span> {a.event ? `— ${a.event.split(' - ')[0]}` : ''} {a.date ? `(${a.date})` : ''}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
          
        </motion.div>
      </section>
    </main>
  );
}
