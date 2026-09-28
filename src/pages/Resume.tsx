import { useEffect } from "react";
import { motion } from "framer-motion";
import { Download, Mail, Github, Linkedin, Briefcase, GraduationCap, Award, Code2, Globe2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import resumeData from "../data/resume.json";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Resume() {
  useEffect(() => {
    document.title = `Resume | ${resumeData.name}`;
  }, []);

  return (
    <main className="min-h-screen overflow-hidden text-foreground pt-32 pb-24">
      <section className="relative px-5 sm:px-8 lg:px-12">
        <div className="hero-grid absolute inset-0 opacity-25" />
        
        <motion.div className="relative z-10 mx-auto max-w-[1300px] bg-card/50 border border-foreground/10 rounded-2xl p-6 sm:p-12 shadow-2xl" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, ease: "easeOut" }}>
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b border-foreground/10 pb-10 mb-10">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-2">{resumeData.name}</h1>
              <p className="text-xl text-primary font-medium">AI & Full-Stack Developer</p>
              
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <a href={`mailto:${resumeData.contact.email}`} className="flex items-center gap-1.5 hover:text-primary transition-colors"><Mail className="h-4 w-4"/> Email</a>
                <a href={`https://${resumeData.contact.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary transition-colors"><Github className="h-4 w-4"/> GitHub</a>
                <a href={`https://${resumeData.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary transition-colors"><Linkedin className="h-4 w-4"/> LinkedIn</a>
                <span className="flex items-center gap-1.5"><Globe2 className="h-4 w-4"/> {resumeData.contact.location}</span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button variant="outline" className="shrink-0 rounded-xl" asChild>
                <a href="/resume/Somesh-Kumar-Sahoo-Resume.pdf" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" /> View Resume
                </a>
              </Button>
              <Button className="shrink-0 rounded-xl" asChild>
                <a href="/resume/Somesh-Kumar-Sahoo-Resume.pdf" download>
                  <Download className="mr-2 h-4 w-4" /> Download Resume
                </a>
              </Button>
            </div>
          </div>

          {/* Profile */}
          <div className="mb-12">
            <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-4 flex items-center gap-2"><Briefcase className="h-5 w-5"/> Professional Summary</h2>
            <p className="text-muted-foreground leading-relaxed">
              {resumeData.summary}
            </p>
          </div>

          <div className="grid md:grid-cols-[3fr_2fr] gap-12">
            
            {/* Main Column */}
            <div className="space-y-12">
              
              {/* Experience */}
              {resumeData.experience.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2"><Briefcase className="h-5 w-5"/> Experience</h2>
                  <div className="space-y-8">
                    {resumeData.experience.map((item, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-baseline mb-1">
                          <h3 className="font-bold text-lg">{item.title}</h3>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">{item.date}</span>
                        </div>
                        <p className="text-primary font-medium text-sm mb-3">{item.company} | {item.location}</p>
                        {item.points && item.points.length > 0 && (
                          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-2">
                            {item.points.map((m, i) => <li key={i}>{m}</li>)}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {resumeData.projects.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2"><Code2 className="h-5 w-5"/> Projects</h2>
                  <div className="space-y-8">
                    {resumeData.projects.map((project, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-baseline mb-1">
                          <h3 className="font-bold text-lg">{project.name}</h3>
                          {project.date && <span className="text-xs text-muted-foreground whitespace-nowrap">{project.date}</span>}
                        </div>
                        {project.link && (
                           <p className="text-primary font-medium text-xs mb-3">{project.link}</p>
                        )}
                        {project.points && project.points.length > 0 && (
                          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-2 mb-3">
                            {project.points.map((m, i) => <li key={i}>{m}</li>)}
                          </ul>
                        )}
                        <p className="text-xs text-muted-foreground">
                           <span className="font-semibold text-foreground">Tools & Frameworks: </span>{project.tools}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-12">
              
              {/* Education */}
              {resumeData.education.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2"><GraduationCap className="h-5 w-5"/> Education</h2>
                  <div className="space-y-6">
                    {resumeData.education.map((item, index) => (
                      <div key={index}>
                        <h3 className="font-bold text-sm leading-tight">{item.institution}</h3>
                        <p className="text-muted-foreground text-xs my-1">{item.location}</p>
                        <p className="text-xs font-medium text-primary mb-1">{item.date} • {item.degree}</p>
                        {item.details && item.details.map((detail, dIndex) => (
                           <p key={dIndex} className="text-xs text-muted-foreground">{detail}</p>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {Object.keys(resumeData.skills).length > 0 && (
                <div>
                  <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6">Technical Skills</h2>
                  <div className="space-y-4">
                    {Object.entries(resumeData.skills).map(([category, skillsStr]) => (
                      <div key={category}>
                        <h3 className="text-xs font-bold uppercase text-muted-foreground mb-2">{category}</h3>
                        <p className="text-sm">{skillsStr as string}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Achievements */}
              {resumeData.achievements && resumeData.achievements.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2"><Award className="h-5 w-5"/> Awards</h2>
                  <ul className="space-y-3">
                    {resumeData.achievements.map((achievement, i) => (
                      <li key={i} className="text-sm text-muted-foreground leading-tight">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {/* Certifications */}
              {resumeData.certifications && resumeData.certifications.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2"><Award className="h-5 w-5"/> Certifications</h2>
                  <ul className="space-y-3">
                    {resumeData.certifications.map((cert, i) => (
                      <li key={i} className="text-sm text-muted-foreground leading-tight">
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </div>
          
        </motion.div>
      </section>
    </main>
  );
}
