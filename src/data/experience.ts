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
};

export const experience: Experience[] = [
  {
    id: "iedc-intern",
    type: "Work",
    title: "Research Intern",
    organization: "IEDC Lab, UEM Kolkata",
    date: "Dec 2025 – Jan 2026",
    description: "Designed and prototyped a BLE multi-beacon spatial quorum system using ESP32 to eliminate proxy attendance. Investigated multi-beacon spatial quorum and Raspberry Pi architectures, and studied facial recognition and liveness detection for identity verification.",
    metrics: ["2-metre verified presence radius"],
    skills: ["BLE", "ESP32", "Raspberry Pi", "Facial Recognition", "Liveness Detection"]
  },
  {
    id: "iem-btech",
    type: "Education",
    title: "B.Tech – Computer Science and Technology",
    organization: "Institute of Engineering and Management, Kolkata",
    date: "July 2024 – July 2028",
    description: "Currently 3rd year. CGPA: 8.31"
  },
  {
    id: "class-xii",
    type: "Education",
    title: "Class XII (Science)",
    organization: "Contai Town R.C. Vidyapith",
    date: "Completed",
    description: "75.33%"
  },
  {
    id: "class-x",
    type: "Education",
    title: "Class X",
    organization: "Contai Town R.C. Vidyapith",
    date: "Completed",
    description: "94.14%"
  }
];
