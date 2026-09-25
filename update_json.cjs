const fs = require('fs');

const path = 'src/data/certifications.json';
const data = JSON.parse(fs.readFileSync(path, 'utf8'));

let orderCounter = 100;

const updatedData = data.map(cert => {
  return {
    id: cert.id,
    title: cert.title,
    type: "Certification",
    category: cert.category,
    event: "",
    issuer: cert.issuer,
    platform: cert.platform,
    date: cert.date,
    description: cert.description || "",
    role: "",
    credentialId: cert.credentialId || "",
    verificationUrl: cert.verificationUrl || "",
    asset: cert.asset || "",
    links: { event: "", organization: "" },
    featured: false,
    order: orderCounter++
  };
});

// Now add the new ones
const newCerts = [
  {
    id: "tech-talks-2024",
    title: "Tech Talks Participation",
    type: "Tech Talk",
    category: "Tech Talks",
    event: "Tech Talks",
    issuer: "",
    platform: "",
    date: "Nov 2024",
    description: "Technical talk on emerging technologies.",
    role: "Participant",
    credentialId: "",
    verificationUrl: "",
    asset: "Tech Talks.pdf",
    links: { event: "", organization: "" },
    featured: true,
    order: 10
  },
  {
    id: "uemcos-2024",
    title: "UEMCOS 24",
    type: "Conference",
    category: "Conference",
    event: "UEMCOS 2024",
    issuer: "UEM",
    platform: "",
    date: "Nov 2024",
    description: "Participation in the UEMCOS 2024 conference.",
    role: "Participant",
    credentialId: "",
    verificationUrl: "",
    asset: "Uemcos-2024.pdf",
    links: { event: "", organization: "" },
    featured: true,
    order: 20
  },
  {
    id: "uncode-10",
    title: "Uncode 10.0",
    type: "Hackathon",
    category: "Hackathon",
    event: "Uncode 10.0",
    issuer: "",
    platform: "",
    date: "Nov 2024",
    description: "Participated in Uncode 10.0 hackathon.",
    role: "Participant",
    credentialId: "",
    verificationUrl: "",
    asset: "Uncde 10.0.pdf",
    links: { event: "", organization: "" },
    featured: false,
    order: 30
  },
  {
    id: "script-grid",
    title: "Script Grid",
    type: "Workshop",
    category: "Workshop",
    event: "Script Grid",
    issuer: "",
    platform: "",
    date: "Nov 2024",
    description: "Participated in Script Grid.",
    role: "Participant",
    credentialId: "",
    verificationUrl: "",
    asset: "Script Grid.pdf",
    links: { event: "", organization: "" },
    featured: false,
    order: 40
  },
  {
    id: "script-grid-2",
    title: "Script Grid 2.0",
    type: "Workshop",
    category: "Workshop",
    event: "Script Grid 2.0",
    issuer: "",
    platform: "",
    date: "Sep 2025",
    description: "Participated in Script Grid 2.0.",
    role: "Participant",
    credentialId: "",
    verificationUrl: "",
    asset: "script grid 2.0.png",
    links: { event: "", organization: "" },
    featured: false,
    order: 50
  }
];

fs.writeFileSync(path, JSON.stringify([...newCerts, ...updatedData], null, 2));

console.log('Done!');
