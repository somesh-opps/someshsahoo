export type WorkExperienceItem = {
  id: string;
  type: "Work";
  role: string;
  organization: string;
  department: string;
  university: string;
  period: string;
  responsibilities: string[];
  technologies: string[];
};

export type EducationExperienceItem = {
  id: string;
  type: "Education";
  degree: string;
  institution: string;
  period: string;
  status?: string;
  grade: string;
};

export type Experience = {
  id: string;
  type: "Work" | "Education";
  title: string;
  organization: string;
  date: string;
  location?: string;
  description?: string;
  metrics?: string[];
  skills?: string[];
  department?: string;
  university?: string;
  status?: string;
  grade?: string;
  responsibilities?: string[];
  technologies?: string[];
};

export const workExperience: WorkExperienceItem[] = [
  {
    id: "iedc-intern",
    type: "Work",
    role: "Research Intern",
    organization: "IEDC Lab",
    department: "Dept. of CST/CSIT/CSE(CS) & CSE(NW)",
    university: "UEM Kolkata",
    period: "Dec 2025 – Jan 2026",
    responsibilities: [
      "Designed and prototyped a BLE multi-beacon spatial quorum system using ESP32 to eliminate proxy attendance.",
      "Achieved verified presence detection within a 2-metre accuracy radius.",
      "Investigated multi-beacon spatial quorum and Raspberry Pi-based architectures.",
      "Studied facial recognition and liveness detection for identity verification.",
    ],
    technologies: ["ESP32", "BLE", "Raspberry Pi", "Facial Recognition", "Liveness Detection"],
  },
];

export const educationExperience: EducationExperienceItem[] = [
  {
    id: "iem-btech",
    type: "Education",
    degree: "B.Tech — Computer Science and Technology",
    institution: "Institute of Engineering and Management",
    period: "July 2024 – July 2028",
    status: "Currently 3rd Year",
    grade: "CGPA: 8.31",
  },
  {
    id: "class-xii",
    type: "Education",
    degree: "Higher Secondary Education — Science",
    institution: "Contai Town R.C. Vidyapith",
    period: "2024",
    grade: "75.33%",
  },
  {
    id: "class-x",
    type: "Education",
    degree: "Secondary Education",
    institution: "Contai Town R.C. Vidyapith",
    period: "2022",
    grade: "94.14%",
  },
];

// Unified array for backward-compatibility with other components
export const experience: Experience[] = [
  {
    id: "iedc-intern",
    type: "Work",
    title: "Research Intern",
    organization: "IEDC Lab, Dept. of CST/CSIT/CSE(CS) & CSE(NW), UEM Kolkata",
    date: "Dec 2025 – Jan 2026",
    department: "Dept. of CST/CSIT/CSE(CS) & CSE(NW)",
    university: "UEM Kolkata",
    description: "Designed and prototyped a BLE multi-beacon spatial quorum system using ESP32 to eliminate proxy attendance. Investigated multi-beacon spatial quorum and Raspberry Pi architectures, and studied facial recognition and liveness detection for identity verification.",
    metrics: ["2-metre verified presence radius"],
    skills: ["ESP32", "BLE", "Raspberry Pi", "Facial Recognition", "Liveness Detection"],
    responsibilities: [
      "Designed and prototyped a BLE multi-beacon spatial quorum system using ESP32 to eliminate proxy attendance.",
      "Achieved verified presence detection within a 2-metre accuracy radius.",
      "Investigated multi-beacon spatial quorum and Raspberry Pi-based architectures.",
      "Studied facial recognition and liveness detection for identity verification.",
    ],
    technologies: ["ESP32", "BLE", "Raspberry Pi", "Facial Recognition", "Liveness Detection"],
  },
  {
    id: "iem-btech",
    type: "Education",
    title: "B.Tech — Computer Science and Technology",
    organization: "Institute of Engineering and Management",
    date: "July 2024 – July 2028",
    status: "Currently 3rd Year",
    grade: "CGPA: 8.31",
    description: "Currently 3rd Year. CGPA: 8.31",
  },
  {
    id: "class-xii",
    type: "Education",
    title: "Higher Secondary Education — Science",
    organization: "Contai Town R.C. Vidyapith",
    date: "2024",
    grade: "75.33%",
    description: "75.33%",
  },
  {
    id: "class-x",
    type: "Education",
    title: "Secondary Education",
    organization: "Contai Town R.C. Vidyapith",
    date: "2022",
    grade: "94.14%",
    description: "94.14%",
  },
];

