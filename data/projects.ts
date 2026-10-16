import type { CreativeItem, Project } from "@/types/project";

/** Add `href` only when a real project URL exists. Replace screenshots in public/images/projects/. */
export const projects: Project[] = [
  {
    slug: "sathipro",
    index: "01",
    title: "SathiPro",
    category: "FULL-STACK SERVICE PLATFORM",
    description:
      "A service platform designed to connect customers with service providers.",
    highlights: [
      "Service discovery",
      "Customer accounts and saved addresses",
      "Service variants",
      "CMS-driven content and media management",
      "Administration and service workflows",
    ],
    tech: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "Redis"],
    image: {
      src: "/images/projects/sathipro.jpg",
      alt: "SathiPro service platform interface",
      label: "Replace: public/images/projects/sathipro.jpg",
    },
  },
  {
    slug: "ez-bus",
    index: "02",
    title: "EZ-Bus",
    category: "TRANSPORTATION & BOOKING",
    description:
      "A bus booking and management platform built around routes, schedules, vehicles, seat selection, fares, and bookings.",
    highlights: [
      "Route management",
      "Seat selection",
      "Schedules and fares",
      "Booking interfaces",
      "Management dashboards",
    ],
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    image: {
      src: "/images/projects/ez-bus.jpg",
      alt: "EZ-Bus booking platform interface",
      label: "Replace: public/images/projects/ez-bus.jpg",
    },
  },
  {
    slug: "pubg-championship",
    index: "03",
    title: "PUBG Mobile Biratnagar Championship",
    category: "GAMING & EVENT PLATFORM",
    description:
      "A website built for a PUBG Mobile tournament involving college participants from Biratnagar.",
    highlights: [
      "Event information",
      "Participant experience",
      "Tournament branding",
      "Digital presentation",
    ],
    tech: ["Web", "Event branding"],
    image: {
      src: "/images/projects/pubg-championship.jpg",
      alt: "PUBG Mobile Biratnagar Championship website",
      label: "Replace: public/images/projects/pubg-championship.jpg",
    },
  },
  {
    slug: "creative-media",
    index: "04",
    title: "Creative Media",
    category: "VIDEO · DESIGN · STORYTELLING",
    description:
      "Selected video editing, graphic design, educational promotions, event content, and social media projects, including work associated with Himalaya Darshan College.",
    highlights: [
      "Video editing",
      "Graphic design",
      "Educational promotions",
      "Event and social content",
    ],
    tech: ["DaVinci Resolve", "Canva"],
    image: {
      src: "/images/projects/creative-media.jpg",
      alt: "Creative media work by Sarthak Neupane",
      label: "Replace: public/images/projects/creative-media.jpg",
    },
  },
];

export const creativeItems: CreativeItem[] = [
  { id: "graphic", title: "Graphic Design", discipline: "Print & digital", shape: "tall" },
  { id: "promo", title: "Promotional Videos", discipline: "Video", shape: "wide" },
  { id: "social", title: "Social Media Creatives", discipline: "Social", shape: "square" },
  { id: "uiux", title: "UI/UX Concepts", discipline: "Interface", shape: "wide" },
  { id: "event", title: "Event Branding", discipline: "Branding", shape: "tall" },
  { id: "edu", title: "Educational Campaigns", discipline: "Campaign", shape: "square" },
  { id: "edit", title: "Video Editing", discipline: "Post-production", shape: "wide" },
].map((c) => ({
  ...c,
  shape: c.shape as CreativeItem["shape"],
  image: {
    src: `/images/creative/${c.id}.jpg`,
    alt: `${c.title} — creative work by Sarthak Neupane`,
    label: `Replace: public/images/creative/${c.id}.jpg`,
  },
}));
