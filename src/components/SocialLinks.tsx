import { Github, Linkedin, Youtube, Twitter, Instagram, Globe, Mail } from "lucide-react";
import { SiDiscord } from "react-icons/si";
import socials from "../data/socials.json";

export interface SocialLinkData {
  id: string;
  name: string;
  username?: string;
  url: string;
  icon: string;
  type: "social" | "contact";
  enabled: boolean;
  order: number;
}

const iconMap: Record<string, any> = {
  github: Github,
  linkedin: Linkedin,
  discord: SiDiscord,
  mail: Mail,
  youtube: Youtube,
  twitter: Twitter,
  instagram: Instagram,
  default: Globe,
};

export function getSocials(): SocialLinkData[] {
  return (socials as SocialLinkData[])
    .filter((s) => s.enabled && s.url.trim().length > 0)
    .sort((a, b) => a.order - b.order);
}

export function SocialLinks({ variant = "icon-only", type }: { variant?: "icon-only" | "contact-card" | "hero", type?: "social" | "contact" }) {
  let links = getSocials();
  if (type) {
    links = links.filter((link) => link.type === type);
  }

  if (variant === "hero") {
    return (
      <>
        {links.map((link) => (
          <a key={link.id} href={link.url} target="_blank" rel="noreferrer" aria-label={`Visit my ${link.name}`} className="group flex items-center gap-[10px] text-[11px] uppercase tracking-[0.16em] text-muted-foreground no-underline transition-colors hover:text-foreground focus:outline-none focus:text-foreground">
            {link.name} <span className="h-px w-[18px] bg-current transition-all group-hover:w-[28px]" />
          </a>
        ))}
      </>
    );
  }

  if (variant === "contact-card") {
    return (
      <>
        {links.map((link) => {
          const Icon = iconMap[link.icon.toLowerCase()] || iconMap.default;
          return (
            <a key={link.id} href={link.url} target="_blank" rel="noreferrer" className="flex min-h-[74px] items-center gap-4 rounded-xl border border-foreground/10 bg-card/35 px-5 transition hover:border-primary/35 hover:bg-card/55" aria-label={`Visit my ${link.name}`}>
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold text-foreground">{link.name}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{link.username || link.url}</span>
              </span>
            </a>
          );
        })}
      </>
    );
  }

  // default: icon-only (for footer)
  return (
    <>
      {links.map((link) => {
        const Icon = iconMap[link.icon.toLowerCase()] || iconMap.default;
        return (
          <a key={link.id} href={link.url} target="_blank" rel="noreferrer" aria-label={`Visit my ${link.name}`} className="transition hover:text-primary focus:outline-none focus:text-primary">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </a>
        );
      })}
    </>
  );
}
