/**
 * Single source of truth for personal details.
 * Replace the placeholders below — see README.md "Where to replace things".
 */
export const site = {
  name: "Sarthak Neupane",
  shortName: "SN.",
  title: "Sarthak Neupane — Developer, Designer, Creator, Traveler",
  description:
    "Personal portfolio, creative studio and travel journal of Sarthak Neupane, an IT student, full-stack developer, designer and visual editor based in Biratnagar, Nepal.",
  /** Production URL, used for canonical links, sitemap and Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sarthakneupane.example",
  /** PLACEHOLDER — replace with the real address. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@example.com",
  location: "Biratnagar, Nepal",
  /** Replace by dropping a file at public/cv/sarthak-neupane-cv.pdf */
  cvPath: "/cv/sarthak-neupane-cv.pdf",
  /** Replace by dropping a cut-out PNG at public/images/portrait.png */
  portrait: {
    src: "/images/portrait.png",
    alt: "Portrait of Sarthak Neupane",
    label: "Replace: public/images/portrait.png (cut-out PNG)",
  },
  /** Defaults for the stacked home images; upload real ones in Admin → Page content. */
  homeImages: [
    { src: "/images/portrait2.jpg", alt: "Portrait of Sarthak Neupane", label: "Upload an image in the admin" },
    { src: "/images/portrait.png", alt: "Portrait of Sarthak Neupane", label: "Upload an image in the admin" },
    { src: "/images/portrait3.jpg", alt: "Portrait of Sarthak Neupane", label: "Upload an image in the admin" },
  ],
  aboutImage: {
    src: "/images/portrait.png",
    alt: "Portrait of Sarthak Neupane",
    label: "Upload an image in the admin",
  },
  /** `url: null` renders as "coming soon" instead of a dead link. */
  socials: [
    { label: "GitHub", url: null as string | null },
    { label: "LinkedIn", url: null as string | null },
    { label: "Instagram", url: null as string | null },
    { label: "YouTube", url: null as string | null },
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Travel", href: "/travel" },
  { label: "Notes", href: "/notes" },
  { label: "Contact", href: "/contact" },
] as const;

export const marqueeItems = [
  "NEXT.JS",
  "REACT",
  "TYPESCRIPT",
  "NESTJS",
  "LARAVEL",
  "POSTGRESQL",
  "MYSQL",
  "UI/UX",
  "VIDEO EDITING",
  "GRAPHIC DESIGN",
  "TRAVEL",
];

export const collabAreas = [
  "Freelance development",
  "Web applications",
  "UI/UX and graphic design",
  "Video editing",
  "Creative collaborations",
  "Travel and storytelling projects",
];
