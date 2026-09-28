import aegisImg from "../../assets/projects/AEGIS.webp";
import cropIntelImg from "../../assets/projects/CropIntel.webp";
import childSafetyImg from "../../assets/projects/Child_safety.webp";
import moneyMirrorImg from "../../assets/projects/moneymirror.webp";

import rawProjects from "../../data/projects.json";
import rawExperience from "../../data/experience.json";
import rawEducation from "../../data/education.json";
import rawCertifications from "../../data/certifications.json";
import rawAchievements from "../../data/achievements.json";

export interface ProjectTechGroup {
  category: string;
  items: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  year?: string;
  shortDescription?: string;
  description?: string;
  role?: string;
  contributions?: string[];
  problem?: string;
  solution?: string;
  features?: string[];
  techStack?: ProjectTechGroup[];
  results?: string[];
  technologies: string[];
  image?: string;
  gallery?: string[];
  github?: string;
  demo?: string;
  video?: string;
  featured?: boolean;
  order?: number;

  // Aliases for compatibility (computed at runtime, not stored in JSON)
  id?: string;
  type?: string;
  githubUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
  tags?: string[];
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
   * e.g. "Google AI Essentials.pdf" or "CSS (Basic) Certificate.webp"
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

export type AchievementType = "hackathon" | "project-competition" | "competition" | "academic" | "research" | "personal" | "award" | "conference" | "tech-talk" | "bootcamp" | "workshop";

export interface AchievementProject {
  title?: string;
  description?: string;
  problem?: string;
  solution?: string;
  features?: string[];
  technologies?: string[];
  techStack?: string[];
  role?: string;
  contribution?: string[];
  results?: string[];
  image?: string;
  gallery?: string[];
  github?: string;
  demo?: string;
  video?: string;
  links?: AchievementLinks;
}

export interface AchievementTeam {
  size?: number;
  members?: string[];
}

export interface AchievementLinks {
  website?: string;
  github?: string;
  demo?: string;
  video?: string;
  event?: string;
}

export interface Achievement {
  id: string;
  order: number;
  type: AchievementType;
  featured?: boolean;
  title: string;
  shortDescription?: string;
  date?: string;
  organization?: string;
  event?: string;
  location?: string;
  result?: string;
  images?: string[];
  /** Single cert filename (legacy) OR array of cert filenames */
  certificate?: string | string[];
  /** Multiple cert filenames (preferred multi-cert form) */
  certificates?: string[];
  description?: string;
  role?: string;
  team?: AchievementTeam;
  problem?: string;
  solution?: string;
  project?: AchievementProject;
  contributions?: string[];
  highlights?: string[];
  reason?: string;
  academicContext?: string;
  performance?: string;
  whyItMatters?: string;
  personalContext?: string;
  researchFocus?: string;
  outcome?: string;
  topic?: string;
  topics?: string[];
  speakers?: string[];
  speaker?: string;
  learnings?: string[];
  learning?: string[];
  skills?: string[];
  experience?: string;
  keyTakeaways?: string[];
  duration?: string;
  focus?: string;
  technologies?: string[];
  handsOnWork?: string;
  activities?: string[];
  organizationRole?: string;
  relatedProject?: string;
  achievement?: string;
  asset?: string;
  link?: string;
  credentialId?: string;
  verificationUrl?: string;
  links?: AchievementLinks;
}

const projectImageMap: Record<string, string> = {
  "AEGIS.webp": aegisImg,
  "CropIntel.webp": cropIntelImg,
  "Child_safety.webp": childSafetyImg,
  "moneymirror.webp": moneyMirrorImg,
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

export const achievements: Achievement[] = (rawAchievements as Achievement[])
  .slice()
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.id.localeCompare(b.id));

export function getProjectBySlug(slug?: string): Project | undefined {
  if (!slug) return undefined;
  return projects.find((p) => p.slug === slug || p.id === slug);
}
