import aegisImg from "../assets/projects/AEGIS.png";
import cropIntelImg from "../assets/projects/CropIntel.png";
import childSafetyImg from "../assets/projects/Child_safety.png";
import moneyMirrorImg from "../assets/projects/moneymirror.png";

import rawProjects from "./projects.json";
import rawExperience from "./experience.json";
import rawEducation from "./education.json";
import rawCertifications from "./certifications.json";
import rawAchievements from "./achievements.json";

export interface ProjectTechGroup {
  category: string;
  items: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  year?: string;
  status?: string;
  shortDescription?: string;
  description?: string;
  technologies: string[];
  github?: string;
  demo?: string;
  video?: string;
  image?: string;
  featured?: boolean;
  problem?: string;
  solution?: string;
  howItWorks?: string[];
  architecture?: string[];
  features?: string[];
  results?: string[];
  challenges?: string[];
  lessons?: string[];
  frontend?: string[];
  backend?: string[];
  aiMl?: string[];
  hardware?: string[];
  database?: string[];
  apis?: string[];
  gallery?: string[];
  techStack?: ProjectTechGroup[];

  // Aliases for compatibility
  id?: string;
  type?: string;
  githubUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
  tags?: string[];
  date?: string;
  longDescription?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  department?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  period?: string;
  current?: boolean;
  description?: string;
  responsibilities?: string[];
  technologies?: string[];
  highlights?: string[];

  // Aliases for compatibility
  title?: string;
  date?: string;
  metrics?: string[];
  skills?: string[];
  type?: "Work" | "Education";
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status?: string;
  grade?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  platform?: string;
  date?: string;
  category: string;
  credentialId?: string;
  verificationUrl?: string;
  /**
   * Primary asset: exact filename inside src/assets/certifications/
   * e.g. "Google AI Essentials.pdf" or "CSS (Basic) Certificate.png"
   * Resolved at runtime via resolveCertificateAsset().
   */
  asset?: string;
  /** Legacy pdf field — kept for backward compatibility. */
  pdf?: string;
  /** Legacy image field — kept for backward compatibility. */
  image?: string;
  description?: string;

  // Alias for compatibility
  url?: string;
}

export interface Achievement {
  id?: string;
  title: string;
  category: "Award" | "Competition" | "Milestone";
  event: string;
  year: string;
  description?: string;
  featured?: boolean;
}

const projectImageMap: Record<string, string> = {
  "AEGIS.png": aegisImg,
  "CropIntel.png": cropIntelImg,
  "Child_safety.png": childSafetyImg,
  "moneymirror.png": moneyMirrorImg,
  "a-larm": aegisImg,
  "cropintel": cropIntelImg,
  "ai-child-safety": childSafetyImg,
  "moneymirror-ai": moneyMirrorImg,
};

export function resolveProjectImage(imageKey?: string, slug?: string): string | undefined {
  if (imageKey && (imageKey.startsWith("http://") || imageKey.startsWith("https://") || imageKey.startsWith("data:"))) {
    return imageKey;
  }
  if (imageKey) {
    const filename = imageKey.split("/").pop() || imageKey;
    if (projectImageMap[filename]) return projectImageMap[filename];
  }
  if (slug && projectImageMap[slug]) {
    return projectImageMap[slug];
  }
  return undefined;
}

export const projects: Project[] = (rawProjects as any[]).map((p) => {
  const resolvedImage = resolveProjectImage(p.image, p.slug);
  return {
    ...p,
    id: p.slug,
    type: p.category,
    githubUrl: p.github || "",
    demoUrl: p.demo || "",
    videoUrl: p.video || "",
    tags: p.technologies || [],
    date: p.year ? (p.status === "Active" ? `${p.year} – Present` : p.year) : undefined,
    longDescription: p.description || p.shortDescription,
    image: resolvedImage,
  };
});

export const workExperience: ExperienceItem[] = (rawExperience as any[]).map((e) => {
  const period = e.period || (e.startDate && e.endDate ? `${e.startDate} – ${e.endDate}` : e.startDate || e.endDate || "");
  return {
    ...e,
    type: "Work",
    title: e.role,
    date: period,
    period,
    metrics: e.highlights || [],
    skills: e.technologies || [],
  };
});

export const educationExperience: EducationItem[] = rawEducation as EducationItem[];

export const experience = [
  ...workExperience.map((w) => ({
    id: w.id,
    type: "Work" as const,
    title: w.role,
    organization: `${w.organization}${w.department ? `, ${w.department}` : ""}${w.location ? `, ${w.location}` : ""}`,
    date: w.period || "",
    description: w.description || "",
    metrics: w.highlights || [],
    skills: w.technologies || [],
    responsibilities: w.responsibilities || [],
    technologies: w.technologies || [],
  })),
  ...educationExperience.map((e) => ({
    id: e.id,
    type: "Education" as const,
    title: e.degree,
    organization: e.institution,
    date: e.period,
    description: `${e.status ? `${e.status}. ` : ""}${e.grade ? `Grade: ${e.grade}` : ""}`,
    status: e.status,
    grade: e.grade,
  })),
];

export const certifications: Certification[] = (rawCertifications as any[]).map((c) => ({
  ...c,
  url: c.verificationUrl || "",
  asset: c.asset || undefined,
  pdf: c.pdf || undefined,
}));

export const certificates = certifications;

export const achievements: Achievement[] = rawAchievements as Achievement[];

export function getProjectBySlug(slug?: string): Project | undefined {
  if (!slug) return undefined;
  return projects.find((p) => p.slug === slug || p.id === slug);
}
