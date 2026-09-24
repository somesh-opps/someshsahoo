import aegisImg from "../assets/projects/AEGIS.png";
import cropIntelImg from "../assets/projects/CropIntel.png";
import childSafetyImg from "../assets/projects/Child_safety.png";
import moneyMirrorImg from "../assets/projects/moneymirror.png";

export type ProjectCategory = "AI/IoT" | "AI / Smart Farming" | "AI/Space Tech" | "Safety System" | "Mobile Application" | "Fintech";

export type Project = {
  id: string;
  title: string;
  type: string;
  category: ProjectCategory;
  description: string;
  tags: string[];
  backgroundColor?: string;
  style?: string;
  image?: string;
  mobileImage?: string;
  githubUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
  date?: string;
  status?: "Active" | "Completed";
  featured?: boolean;
  longDescription?: string;
  problem?: string;
  solution?: string;
  howItWorks?: string[];
  architecture?: string[];
  features?: string[];
  results?: string[];
  challenges?: string[];
  lessons?: string[];
  techStack?: {
    category: string;
    items: string[];
  }[];
};

export const projects: Project[] = [
  {
    id: "a-larm",
    title: "AEGIS Mission Control",
    type: "AI/Space Tech",
    category: "AI/Space Tech",
    date: "Aug 2026 – Present",
    description: "AI-powered space-weather monitoring system using Aditya-L1 SWIS data with <5% false positive rate.",
    longDescription: "AI-powered space-weather monitoring system utilizing Aditya-L1 SWIS data. Built an Isolation Forest anomaly detection model trained on 12 months of satellite data, achieving a false positive rate of under 5%.",
    tags: ["FastAPI", "MongoDB Atlas", "NumPy", "Pandas", "SciPy", "CDFLib", "Groq API", "Llama 3", "Pydantic", "Uvicorn"],
    backgroundColor: "orange",
    status: "Active",
    featured: true,
    image: aegisImg,
    problem: "Space weather events like solar flares and coronal mass ejections can disrupt satellite communications, power grids, and navigation systems. Existing monitoring systems lack real-time AI-driven anomaly detection on India's Aditya-L1 satellite data.",
    solution: "An intelligent monitoring pipeline that ingests SWIS (Solar Wind Ion Spectrometer) data from the Aditya-L1 satellite, applies Isolation Forest anomaly detection to identify space weather anomalies, and provides AI-powered insights through a natural language interface.",
    howItWorks: [
      "Ingests 12 months of Aditya-L1 SWIS satellite data in CDF format",
      "Data preprocessing and feature engineering with NumPy, Pandas, SciPy",
      "Isolation Forest model detects anomalous space weather patterns",
      "FastAPI backend exposes real-time monitoring endpoints",
      "Groq API + Llama 3 generates human-readable space weather insights",
      "MongoDB Atlas stores processed data and detection history"
    ],
    architecture: [
      "Data ingestion layer (CDFLib, NumPy, Pandas, SciPy)",
      "Isolation Forest anomaly detection model",
      "FastAPI backend with Pydantic validation",
      "Groq API + Llama 3 for AI-powered insights",
      "MongoDB Atlas for persistent storage",
      "Uvicorn ASGI server"
    ],
    features: [
      "Isolation Forest anomaly detection",
      "12 months of Aditya-L1 SWIS satellite data",
      "<5% false positive rate",
      "AI-powered insights via Llama 3",
      "Real-time monitoring endpoints"
    ],
    results: [
      "<5% false positive rate on anomaly detection",
      "12 months of satellite data processed",
      "Real-time space weather monitoring",
      "AI-generated natural language insights"
    ],
    challenges: [
      "Parsing and preprocessing CDF format satellite data at scale",
      "Tuning Isolation Forest parameters for optimal false positive rate",
      "Generating meaningful natural language explanations of complex space weather phenomena"
    ],
    techStack: [
      { category: "AI/ML", items: ["Isolation Forest", "Groq API", "Llama 3"] },
      { category: "Data", items: ["NumPy", "Pandas", "SciPy", "CDFLib"] },
      { category: "Backend", items: ["FastAPI", "Pydantic", "Uvicorn"] },
      { category: "Database", items: ["MongoDB Atlas"] }
    ]
  },
  {
    id: "cropintel",
    title: "CropIntel",
    type: "AI / Smart Farming",
    category: "AI / Smart Farming",
    date: "Feb 2026 – Present",
    description: "AI-powered smart farming assistant for crop disease detection and agricultural guidance.",
    longDescription: "AI-powered smart farming assistant capable of crop disease detection and agricultural guidance. Integrated Llama 3.2 Vision and Gemini AI for image-based diagnosis and intelligent farming chat. Includes multilingual support for 10+ Indian regional languages.",
    tags: ["Flutter", "Flask/FastAPI", "MongoDB Atlas", "Llama 3.2 Vision", "Gemini AI", "Ollama", "ESP32", "BLE"],
    backgroundColor: "green",
    status: "Active",
    featured: true,
    image: cropIntelImg,
    problem: "Small-scale farmers in India lack access to agricultural experts for timely crop disease diagnosis. Language barriers further limit their ability to use existing digital tools, as most are available only in English.",
    solution: "An AI-powered mobile assistant that uses on-device image analysis to diagnose crop diseases, provides agricultural guidance through an intelligent chat interface, and supports 10+ Indian regional languages — making expert-level farming advice accessible to rural farmers.",
    howItWorks: [
      "Farmer captures a photo of the affected crop via the Flutter app",
      "Llama 3.2 Vision analyzes the image for disease identification",
      "Gemini AI provides detailed treatment recommendations",
      "Intelligent chat interface answers follow-up farming questions",
      "Multilingual support translates guidance into the farmer's preferred language",
      "ESP32 sensors monitor environmental conditions via BLE"
    ],
    architecture: [
      "Flutter mobile application",
      "Flask/FastAPI backend server",
      "Llama 3.2 Vision for image analysis (via Ollama)",
      "Gemini AI for agricultural intelligence",
      "MongoDB Atlas for data storage",
      "ESP32 + BLE for environmental sensor data"
    ],
    features: [
      "Image-based crop disease diagnosis",
      "Intelligent farming chat",
      "Multilingual support for 10+ Indian regional languages",
      "Environmental monitoring via IoT sensors",
      "Offline-capable local LLM inference"
    ],
    results: [
      "Multilingual support for 10+ Indian regional languages",
      "Real-time crop disease identification from images",
      "Integration of local LLM for privacy-preserving AI"
    ],
    challenges: [
      "Calibrating BLE signal strength for consistent accuracy across different environments",
      "Handling edge cases in facial recognition under varying lighting conditions",
      "Ensuring liveness detection robustness against sophisticated spoofing"
    ],
    techStack: [
      { category: "AI/ML", items: ["Llama 3.2 Vision", "Gemini AI", "Ollama"] },
      { category: "Hardware", items: ["ESP32", "BLE sensors"] },
      { category: "Backend", items: ["Flask/FastAPI", "Python"] },
      { category: "Database", items: ["MongoDB Atlas"] },
      { category: "Frontend", items: ["Flutter"] }
    ]
  },
  {
    id: "ai-child-safety",
    title: "AI-Based Child Safety System",
    type: "Safety System",
    category: "Safety System",
    date: "July 2025 – Present",
    description: "AI-powered child safety system for secure child and guardian verification using RFID and facial recognition.",
    longDescription: "An intelligent AI-powered child safety system designed for secure child and guardian verification. Utilizes RFID alongside facial recognition for an automated check-in and check-out mechanism.",
    tags: ["Arduino UNO R3", "MFRC522 RFID", "OpenCV", "Google Sheets API", "WhatsApp alerts", "PySerial"],
    backgroundColor: "violet",
    status: "Active",
    featured: true,
    image: childSafetyImg,
    problem: "Schools and daycare centers lack robust systems to verify that only authorized guardians can pick up children. Manual processes are error-prone and create security vulnerabilities.",
    solution: "A dual-verification system combining RFID card scanning with facial recognition to ensure only registered guardians can check children in or out. Automated WhatsApp alerts notify parents instantly.",
    howItWorks: [
      "Guardian scans their RFID card at the entry point (MFRC522 reader)",
      "Arduino UNO R3 reads the card and initiates verification via PySerial",
      "OpenCV performs facial recognition to confirm guardian identity",
      "Successful verification triggers automated WhatsApp alert to parents",
      "Check-in/check-out records logged to Google Sheets for audit trail"
    ],
    features: [
      "RFID and facial recognition dual verification",
      "Secure child and guardian verification",
      "WhatsApp alerts integration",
      "Google Sheets audit trail",
      "Automated check-in/check-out"
    ],
    techStack: [
      { category: "AI/ML", items: ["OpenCV (facial recognition)"] },
      { category: "Hardware", items: ["Arduino UNO R3", "MFRC522 RFID reader"] },
      { category: "Backend", items: ["Python", "PySerial"] },
      { category: "Integration", items: ["Google Sheets API", "WhatsApp alerts"] }
    ]
  },
  {
    id: "moneymirror-ai",
    title: "MoneyMirror AI",
    type: "Fintech",
    category: "Fintech",
    date: "Jan 2026 – Present",
    description: "Upload Your Transactions → Understand Your Future in Under 60 Seconds",
    longDescription: "AI-driven personal finance app that parses transaction logs and forecasts financial trajectories using LLMs and intelligent data analytics.",
    tags: ["React", "TypeScript", "Python", "FastAPI", "MongoDB", "AI", "Gemini", "Grok"],
    backgroundColor: "red",
    status: "Active",
    featured: true,
    image: moneyMirrorImg,
    problem: "Personal finance tracking tools are often passive, retrospective, and tedious to populate manually, leaving users without actionable predictive insights.",
    solution: "MoneyMirror AI instantly processes transaction uploads, applies LLM pattern recognition to analyze spending habits, and generates predictive future trajectory models in under 60 seconds.",
    howItWorks: [
      "User uploads CSV or bank transaction export",
      "FastAPI backend parses and categorizes financial entries",
      "Gemini & Grok AI models analyze cash flow patterns and financial health",
      "Interactive React dashboard visualizes future wealth projections"
    ],
    features: [
      "Instant 60-second transaction analysis",
      "AI-driven future trajectory forecasting",
      "Automated spending categorization",
      "Interactive financial health scorecards"
    ],
    techStack: [
      { category: "AI/ML", items: ["Gemini AI", "Grok LLM"] },
      { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", items: ["FastAPI", "Python"] },
      { category: "Database", items: ["MongoDB"] }
    ]
  },
  {
    id: "tamper-resistant-smart-attendance",
    title: "Tamper-Resistant Smart Attendance System using BLE & Facial Biometrics",
    type: "AI/IoT",
    category: "AI/IoT",
    date: "Nov 2025 – Aug 2026",
    description: "A tamper-resistant BLE + facial biometrics attendance system with 96% recognition accuracy.",
    longDescription: "Developed a tamper-resistant BLE + facial biometrics attendance system with 96% recognition accuracy. Tested across a 200+ student deployment environment. Implemented multi-beacon spatial verification using ESP32 and Raspberry Pi, combined with facial recognition and liveness detection.",
    tags: ["Flutter", "Python", "FastAPI", "MongoDB", "DeepFace", "FaceNet", "TensorFlow/Keras", "OpenCV", "MQTT", "WebSockets", "Arduino/C++"],
    backgroundColor: "blue",
    status: "Completed",
    featured: false,
    problem: "Existing attendance systems are vulnerable to proxy attendance — students can sign in for absent peers. Traditional biometric-only systems lack spatial verification, and GPS-based solutions are too imprecise for classroom-level accuracy.",
    solution: "A multi-layered verification system combining BLE multi-beacon spatial quorum (ESP32) for precise indoor positioning with facial recognition and liveness detection to confirm identity. The system ensures a student is physically present within a 2-metre radius of the designated classroom area.",
    howItWorks: [
      "ESP32 BLE beacons broadcast signals within each classroom zone",
      "Student's Flutter app receives BLE signals from multiple beacons",
      "Spatial quorum algorithm verifies presence within 2-metre accuracy",
      "Facial recognition via DeepFace/FaceNet confirms identity",
      "Liveness detection prevents photo/video spoofing attempts",
      "Attendance data synced to backend via MQTT and WebSockets"
    ],
    architecture: [
      "Flutter mobile app for student interface",
      "ESP32 BLE beacons for spatial verification",
      "Raspberry Pi as edge processing nodes",
      "FastAPI backend for attendance management",
      "MongoDB for data persistence",
      "MQTT for real-time communication",
      "WebSockets for live status updates"
    ],
    features: [
      "96% recognition accuracy",
      "Tested across 200+ student deployment environment",
      "Multi-beacon spatial verification using ESP32 and Raspberry Pi",
      "Facial recognition and liveness detection",
      "2-metre verified presence radius",
      "Real-time attendance sync via MQTT"
    ],
    results: [
      "96% facial recognition accuracy",
      "200+ student deployment testing",
      "2-metre spatial verification precision",
      "Eliminated proxy attendance vulnerability"
    ],
    challenges: [
      "Calibrating BLE signal strength for consistent 2-metre accuracy across different environments",
      "Handling edge cases in facial recognition under varying lighting conditions",
      "Ensuring liveness detection robustness against sophisticated spoofing"
    ],
    techStack: [
      { category: "AI/ML", items: ["DeepFace", "FaceNet", "TensorFlow/Keras", "OpenCV"] },
      { category: "Hardware", items: ["ESP32", "Raspberry Pi", "Arduino/C++"] },
      { category: "Backend", items: ["FastAPI", "Python", "MQTT", "WebSockets"] },
      { category: "Database", items: ["MongoDB"] },
      { category: "Frontend", items: ["Flutter"] }
    ]
  },
  {
    id: "bitverse",
    title: "BitVerse",
    type: "Mobile Application",
    category: "Mobile Application",
    date: "2025",
    description: "Collaborative mobile app for hackathon tracking and productivity.",
    longDescription: "A collaborative mobile app built for hackathon tracking with automated reminder functionality, user search, and passkey authentication.",
    tags: ["Flutter", "Flask", "MongoDB Atlas", "Gmail SMTP"],
    backgroundColor: "gray",
    status: "Completed",
    featured: false,
    features: [
      "Shared hackathon tracking",
      "Automated reminder functionality",
      "User search",
      "Passkey authentication"
    ]
  }
];
