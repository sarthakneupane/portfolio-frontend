export const skillGroups = [
  {
    title: "Development",
    items: [
      "JavaScript", "TypeScript", "React", "Next.js", "NestJS", "Node.js",
      "Laravel", "PHP", "REST APIs", "PostgreSQL", "MySQL", "Redis", "Git",
    ],
  },
  {
    title: "Creative",
    items: [
      "DaVinci Resolve", "Canva", "UI/UX", "Graphic Design", "Video Editing",
      "Visual Storytelling",
    ],
  },
  {
    title: "Current interests",
    items: [
      "Product Engineering", "Backend Architecture", "Cloud Storage",
      "Performance", "System Design", "Creative Technology", "Travel Photography",
    ],
  },
] as const;

export const services = [
  {
    index: "01",
    title: "Development",
    body: "Full-stack web applications, REST APIs, backend systems, databases, and digital platforms.",
    tech: "React · Next.js · NestJS · TypeScript · Laravel · PHP · PostgreSQL · MySQL",
    cta: "EXPLORE PROJECTS ↗",
    href: "/work",
  },
  {
    index: "02",
    title: "Design & Visual Media",
    body: "UI/UX concepts, graphic design, social media creatives, promotional videos, and visual storytelling.",
    tech: "DaVinci Resolve · Canva",
    cta: "EXPLORE CREATIVE WORK ↗",
    href: "/work#creative",
  },
  {
    index: "03",
    title: "Travel & Storytelling",
    body: "Travel blogs, trekking journals, destination guides, photography, personal experiences, and stories from the road.",
    tech: "Field notes · Photography",
    cta: "EXPLORE TRAVEL JOURNAL ↗",
    href: "/travel",
  },
] as const;
