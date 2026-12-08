// Portfolio content — keep every claim tied to work that can be discussed or demonstrated.

export const profile = {
  name: "Bhavya Shukla",
  role: "Creative Frontend Developer",
  email: "bhavyashukla759@gmail.com",
  githubUser: "bhavya21A",
  github: "https://github.com/bhavya21A",
  linkedin: "https://www.linkedin.com/in/thebhavyashukla/",
};

export const navItems = [
  ["Work", "work"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Learning", "learning"],
];

export const projects = [
  {
    title: "FRAME",
    type: "Creative production workspace",
    category: "interactive",
    visual: "frame",
    screenshot: "/images/projects/frame/desktop.webp",
    period: "2026",
    summary: "A cinematic workspace concept for creative teams to plan video productions, organise storyboards and keep production details in one place.",
    stack: ["React", "JavaScript", "CSS", "Cloudflare"],
    live: "https://frame.bhavya-studio.workers.dev/",
    github: "https://github.com/bhavya21A/frame",
  },
  {
    title: "MOOD",
    type: "Experimental creative playground",
    category: "interactive",
    visual: "mood",
    screenshot: "/images/projects/mood/desktop.webp",
    period: "2026",
    status: "In progress",
    summary: "An expressive web playground exploring animated typography, tactile interactions, bold colour and playful interface details.",
    stack: ["React", "JavaScript", "CSS"],
    live: "https://mood.bhavya-studio.workers.dev/",
    github: "https://github.com/bhavya21A/MOOD",
  },
  {
    title: "Auraan",
    type: "Desktop music experience",
    category: "product",
    visual: "auraan",
    screenshot: "/images/projects/auraan/desktop.webp",
    period: "2025–26",
    summary: "A desktop-first music player with persistent playback, a compact mini-player and a focused listening interface.",
    stack: ["React", "JavaScript", "YouTube API", "Supabase"],
    live: "https://auraan.vercel.app/",
    github: "https://github.com/bhavya21A/Auraan",
  },
  {
    title: "Creovis",
    type: "Digital studio & agency website",
    category: "web",
    visual: "creovis",
    screenshot: "/images/projects/creovis/desktop.webp",
    period: "2025–26",
    status: "Website currently offline",
    summary: "The website for a digital studio I co-founded, bringing its web development and digital growth services together in one clear brand experience.",
    stack: ["React", "JavaScript", "Vite", "Supabase"],
    live: null,
    github: "https://github.com/bhavya21A/creovis-web",
  },
];

export const skillGroups = [
  {
    title: "Frontend development",
    description: "The part of the stack I enjoy most: turning a design idea into a responsive, usable interface.",
    skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive design", "UI interactions"],
  },
  {
    title: "Product thinking",
    description: "Looking beyond the screen to understand the workflow, the edge cases and what could be simpler.",
    skills: ["Wireframing", "Component thinking", "UX details", "Accessibility basics", "Prototyping"],
  },
  {
    title: "Tools & exploration",
    description: "The tools I use to build, collaborate, test ideas and keep learning.",
    skills: ["Git & GitHub", "VS Code", "Canva", "AI-assisted workflows", "MySQL (foundational)", "C++"],
  },
];

export const experiences = [
  {
    role: "Co-Founder & Head of Technology",
    org: "Creovis",
    period: "Mar 2025 — Present",
    points: [
      "Co-founded a digital studio working across web development and digital growth.",
      "Led technical direction and frontend development for the company website and client-facing work.",
      "Translated business requirements into practical website features and ongoing improvements.",
    ],
  },
  {
    role: "Founding Team Leader",
    org: "Tech Dev Club",
    period: "Jun 2025 — Present",
    points: [
      "Helped lead student tech initiatives, event coordination and community participation.",
      "Worked on the organising team for AI x Blockchain Summit and HackWithIndia / Devnovate, welcoming 130+ attendees.",
    ],
  },
  {
    role: "Student Ambassador",
    org: "Viral Fission",
    period: "May 2023 — Sep 2024",
    points: [
      "Supported student outreach, campaign promotion and campus communication.",
      "Helped increase event participation and visibility through peer engagement.",
    ],
  },
];

export const education = {
  degree: "B.Tech — Computer Science & Engineering (IoT specialization)",
  institution: "Greater Noida Institute of Technology · Dr. A.P.J. Abdul Kalam Technical University",
};

export const certifications = [
  "Google Cloud Arcade Facilitator Program · Jul 2024",
  "Microsoft Azure Fundamentals · Oct 2024",
  "Microsoft Security, Compliance & Identity Fundamentals · Sep 2024",
  "Infosys Springboard Virtual Internship 6.0 · Jun 2025",
];

export const achievements = [
  "Smart India Hackathon 2023 — qualified for the first round with EquityPlus, a targeted dropout analysis concept for inclusive education.",
];
