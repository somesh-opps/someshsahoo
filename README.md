# Somesh Kumar Sahoo — Portfolio

Personal portfolio showcasing my work across AI/ML, computer vision, IoT, edge systems, and full-stack development.

## About

I am a Computer Science and Technology undergraduate focused on AI/ML, Computer Vision, IoT, and Edge AI. This portfolio serves as a central hub to showcase my projects, technical work, research experience, achievements, and certifications.

## Features

- **Responsive Portfolio**: Adapts seamlessly to all device sizes.
- **Animated Hero**: Engaging introduction with dynamic elements.
- **Interactive Skills Visualization**: 3D interactive skill sphere.
- **Shared Navigation**: A single source of truth global navbar with theme toggle.
- **Featured Projects & Archive**: Dedicated project case studies and listings.
- **Experience & Education**: Timeline of my professional and academic journey.
- **Achievements & Certifications**: Dedicated galleries showcasing milestones and verified certificates.
- **Guestbook**: Interactive Supabase-backed visitor log.
- **Contact Section**: Centralized communication links.
- **Data-Driven Architecture**: Content is populated dynamically from JSON files.
- **Framer Motion Animations**: Smooth page transitions and micro-interactions.

## Projects

Highlights from my project implementation data:

- **AEGIS Mission Control**
- **CropIntel**
- **AI-Based Child Safety System**
- **MoneyMirror AI**
- **A-LARM**
- **BitVerse**
- **Tamper-Resistant Smart Attendance System**

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui

### Animation & UI
- Framer Motion
- Lucide React
- React Icons

### Backend / APIs
- FastAPI
- Flask
- REST APIs

### AI / ML
- Python
- TensorFlow
- PyTorch
- Keras
- Scikit-learn
- OpenCV
- DeepFace
- FaceNet
- Ollama

### Databases / Cloud
- MongoDB
- MongoDB Atlas
- Firebase
- AWS
- Google Cloud

### IoT / Embedded
- ESP32
- Raspberry Pi
- Arduino
- BLE
- MQTT
- WebSockets

## Portfolio Pages

The single-page application is structured with the following routes:

- `/` — The main homepage covering Hero, About, Experience, Skills, Featured Projects, and Contact sections.
- `/projects` — A comprehensive archive of all my development and research projects.
- `/projects/:slug` — Deep-dive case studies for individual projects.
- `/achievements` — A timeline of competition wins, hackathons, and milestones.
- `/certificates` — A dedicated interactive gallery for verified credentials and course completions.
- `/guestbook` — A public message board where visitors can leave a note.
- `/resume` — A dedicated page for viewing and downloading my technical resume.

## Data-Driven Content

The portfolio's content is abstracted into a JSON-driven architecture, making it easy to update without modifying presentation components:

- `src/data/projects.json`
- `src/data/experience.json`
- `src/data/education.json`
- `src/data/achievements.json`
- `src/data/certifications.json`
- `src/data/socials.json`

## Certificates

Certificates are handled through an interactive portfolio gallery and lightbox system. The original source files are securely maintained in `src/assets/certifications/` and the system natively supports **PDF**, **PNG**, and **JPG/JPEG** formats. PDF certificates render visual previews seamlessly in the gallery alongside standard images.

## Social Links

Social and profile links are entirely data-driven via `src/data/socials.json`. The portfolio dynamically parses these values to populate the global navigation, contact section, and footer elements, supporting integrated GitHub and LinkedIn profiles.

## Guestbook

The guestbook allows visitors to leave public messages. It is integrated directly with Supabase for real-time submissions. To run the guestbook locally, you must configure a Supabase project and provide the corresponding environment variables.

## Local Development

To run this project locally on your machine:

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

## Build

To compile the application for production using Vite:

```bash
npm run build
```

You can preview the built production bundle using `npm run preview`.

## Deployment

The portfolio is deployed on **Vercel**. 
The project includes a custom `vercel.json` file which contains a rewrite rule (`"source": "/(.*)", "destination": "/index.html"`) to properly handle React Router DOM's SPA routing.

## Environment Variables

For the Supabase-powered guestbook to function, create a `.env` file in the root directory and define the following variables:

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

> **Note**: Never commit your real `.env` file containing live credentials to version control. Reference `.env.example` for the required schema.

## Design

The visual direction follows a premium, dark editorial aesthetic:
- Deep purple background with bronze and golden accents.
- Modern glassmorphism style cards (glass-style cards).
- Elegant typography mixing **Cormorant Garamond** (headings) and **DM Sans** (body).
- Subtle, textured background grids.
- Fluid, physics-based Framer Motion animations and responsive layouts.

## Project Structure

```text
src/
├── assets/         # Static assets (images, certifications)
├── components/     # Reusable React components and UI elements
├── data/           # JSON files acting as the CMS
├── lib/            # Utility functions and configuration
└── pages/          # Top-level React Router views
```

## Author

**Somesh Kumar Sahoo**
- **GitHub:** [https://github.com/somesh-opps](https://github.com/somesh-opps)
- **LinkedIn:** [https://linkedin.com/in/someshkumarsahoo](https://linkedin.com/in/someshkumarsahoo)
- **Email:** someshkumarsahoo28@gmail.com

## License

This project is open-source and available under the **MIT License**. See the `LICENSE` file for more details.