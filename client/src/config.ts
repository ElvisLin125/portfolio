export const portfolioConfig = {
  name: "Elvis Lin",
  bio: "I’m a fullstack engineer who cares just as much about how things feel as how they function. With a strong eye for design, I build products that are thoughtful end to end, balancing clean architecture with intuitive, consistent user experiences.",
  resumeUrl: "/Elvis_Lin_Fullstack_Resume.pdf",
  projects: [
    {
      id: 4,
      title: "Pardle",
      description:
        "A daily browser golf game with one hole to finish in four strokes. Play the daily challenge, revisit past holes, or work on your swing at the practice range.",
      videoUrl:
        "https://res.cloudinary.com/ddxbfapey/video/upload/v1796846063/Untitled_u3ml9z.mov",
      link: "https://pardle-phi.vercel.app/",
      techStack: [
        "Three.js",
        "React",
        "Next.js",
        "TypeScript",
        "Web Audio API",
        "Tailwind CSS",
        "shadcn/ui",
        "Radix UI",
        "Node.js",
        "npm",
        "Vite",
        "Vinext",
        "Vercel",
        "Claude",
        "Codex",
      ],
      featured: true,
    },
    {
      id: 0,
      title: "Betty's Bakery",
      description:
        "A full-stack ordering site for a small home baking business. Customers browse the week's menu, build custom cookie boxes, and pay by Zelle; the owner runs everything — menu, weekly availability, orders, photos, reviews, and announcements — from a single admin dashboard. Built with Next.js App Router, Prisma, and a JWT-cookie admin auth flow.",
      videoUrl:
        "https://res.cloudinary.com/ddxbfapey/video/upload/v1785876025/Screen_Recording_2026-08-04_at_1.32.51_PM_eqyr4u.mov",
      link: "https://www.bettysbaking.com/",
      techStack: [
        "Next.js",
        "TypeScript",
        "Prisma",
        "PostgreSQL",
        "Tailwind CSS",
        "Framer Motion",
        "Vercel",
      ],
      featured: true,
    },
    {
      id: 1,
      title: "Photography and Film Portfolio",
      description:
        "A cinematic, minimalist portfolio website showcasing my photography and film skills. Built with pure HTML, CSS, and JavaScript to showcase my ability to create engaging, performant web experiences without relying on frameworks.",
      // imageUrl: "https://images.unsplash.com/photo-1481481600673-6140111ea51a",
      imageUrl: "/portfolio.png",
      link: "https://elvislin125.github.io/ElvisLinPhotography/",
      techStack: ["HTML", "CSS", "JavaScript"],
      featured: true,
    },
    {
      id: 2,
      title: "Bessy Preview Site",
      description:
        "A preview site for my startup, Bessy, an AI-powered fashion platform.",
      imageUrl: "/bessy.png",
      link: "https://bessy-website.vercel.app/",
      techStack: ["Next.js", "React", "Vercel", "Figma"],
      featured: false,
    },
    {
      id: 3,
      title: "Zillow Extension",
      description:
        "Extension to speed up Zillow listing review with a floating, sleek quick-scan panel.",
      imageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead2708",
      videoUrl:
        "https://res.cloudinary.com/ddxbfapey/video/upload/v1772518924/zillow_lnloum.mov",
      link: "https://github.com/ElvisLin125/zillow-extension",
      techStack: ["JavaScript", "Chrome Extensions API", "HTML"],
      featured: true,
    },
  ],
  experiences: [
    {
      id: 1,
      company: "Optum (Developer Portal)",
      role: "Fullstack Engineer",
      startDate: "2024",
      endDate: "Present",
      description:
        "Spearheaded implementation of a module federation architecture. Led the creation of service health monitoring dashboard.",
      skills: ["React", "TypeScript", "Java", "AWS", "Module Federation"],
    },
    {
      id: 2,
      company: "Optum (Design Systems)",
      role: "Frontend Engineer",
      startDate: "2023",
      endDate: "2024",
      description:
        "Built token-based theming system. Developed accessible React component library used by dozens teams across the organization.",
      skills: [
        "React",
        "TypeScript",
        "styled-components",
        "SASS",
        "Accessibility",
      ],
    },
    {
      id: 3,
      company: "SAP",
      role: "Fullstack Developer Intern",
      startDate: "2022",
      endDate: "2022",
      description:
        "Implemented configuration-driven form generation. Accelerated feature development for partner teams.",
      skills: ["React", "Node.js", "Microsoft Teams Integration"],
    },
    {
      id: 4,
      company: "UnitedHealth Group",
      role: "Software Engineering Intern",
      startDate: "2022",
      endDate: "2022",
      description:
        "Built an automated tool to validate SSL certificates across 4,300+ ESXi hosts, saving over 12 hours of effort per day.",
      skills: ["Python", "Automation"],
    },
  ],
  skills: [
    { id: 1, category: "Frontend", name: "React / Next.js" },
    { id: 2, category: "Frontend", name: "TypeScript" },
    { id: 3, category: "Frontend", name: "Framer Motion" },
    { id: 4, category: "Frontend", name: "Tailwind CSS" },
    { id: 5, category: "Backend", name: "Node.js / Express" },
    { id: 6, category: "Backend", name: "PostgreSQL / Drizzle" },
    { id: 7, category: "Backend", name: "Redis" },
    { id: 8, category: "DevOps", name: "Docker / CI/CD" },
  ],
  contact: {
    email: "elvis.125.ma@gmail.com",
    linkedin: "https://www.linkedin.com/in/yourprofile",
    github: "https://github.com/elvislin125",
    location: "California, USA",
    status: "Open to new opportunities",
  },
};
