export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  image?: string;
  url?: string;
};

export const certificates: Certificate[] = [
  {
    id: "adv-sys-sec",
    title: "Advanced System Security Topics",
    issuer: "University of Colorado / Coursera",
    date: "Nov 2025",
    category: "Cybersecurity"
  },
  {
    id: "aws-cloud",
    title: "Introduction to Information Technology and AWS Cloud",
    issuer: "Amazon Web Services / Coursera",
    date: "Oct 2025",
    category: "Cloud"
  },
  {
    id: "gcp-sec",
    title: "Introduction to Security Principles in Cloud Computing",
    issuer: "Google Cloud Security / Coursera",
    date: "Oct 2025",
    category: "Cloud"
  },
  {
    id: "cyber-sec",
    title: "Cyber Security Fundamentals",
    issuer: "University of London / Coursera",
    date: "Oct 2025",
    category: "Cybersecurity"
  },
  {
    id: "google-ai",
    title: "Google AI Essentials",
    issuer: "Google / Coursera",
    date: "Dec 2024",
    category: "AI / ML"
  },
  {
    id: "info-theory",
    title: "Information Theory",
    issuer: "The Chinese University of Hong Kong / Coursera",
    date: "Mar 2026",
    category: "Data / Theory"
  },
  {
    id: "tech-talks",
    title: "Tech Talks",
    // TODO: Add issuer/date metadata — image asset not found in project
    issuer: "Unknown — confirm with owner",
    date: "Unknown — confirm with owner",
    category: "Programs / Events"
    // image: "/src/assets/certificates/Tech Talks certificate.jpg"  // Asset missing from project
  },
  {
    id: "uemcos-24",
    title: "UEMCOS 24",
    // TODO: Add issuer/date metadata — image asset not found in project
    issuer: "Unknown — confirm with owner",
    date: "Unknown — confirm with owner",
    category: "Programs / Events"
    // image: "/src/assets/certificates/UEMCOS 24 certificate.jpg"  // Asset missing from project
  },
  {
    id: "uncode-10",
    title: "Uncode 10.0",
    // TODO: Add issuer/date metadata — image asset not found in project
    issuer: "Unknown — confirm with owner",
    date: "Unknown — confirm with owner",
    category: "Programs / Events"
    // image: "/src/assets/certificates/Uncode 10.0 certificate.jpg"  // Asset missing from project
  },
  {
    id: "script-grid",
    title: "Script Grid",
    // TODO: Add issuer/date metadata — image asset not found in project
    issuer: "Unknown — confirm with owner",
    date: "Unknown — confirm with owner",
    category: "Programs / Events"
    // image: "/src/assets/certificates/Script Grid certificate.png"  // Asset missing from project
  }
];
