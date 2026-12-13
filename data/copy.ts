/**
 * Default page copy. The API overrides any field the admin has filled in
 * (Admin → Page content); everything else falls back to these strings.
 * Keep identical to backend/app/Support/PageCopy.php.
 */
export const copyDefaults = {
  hero: {
    eyebrow: "Developer · Designer · Creator · Traveler",
    intro: "I build digital products, create visual stories, and explore the world one journey at a time.",
    locationLine: "BASED IN BIRATNAGAR, NEPAL",
    primaryCta: "EXPLORE MY WORK ↓",
    secondaryCta: "LET'S CONNECT ↗",
  },
  nav: { cta: "LET'S CONNECT" },
  aboutIntro: {
    label: "A LITTLE ABOUT ME",
    headline: "Curious by nature. Creative by practice.",
    headlineAccent: "Technical by choice.",
    paragraphs: [
      "I'm an IT student and multi-disciplinary creator from Biratnagar, Nepal. My interests span software development, interface design, video editing, graphic design, and travel.",
      "I enjoy solving practical problems, learning new technologies, visiting new places, and turning ideas into tangible projects.",
    ],
    linkLabel: "MORE ABOUT ME ↗",
  },
  aboutFull: {
    lead: "I'm Sarthak Neupane, an IT student and multidisciplinary creator based in Biratnagar, Nepal.",
    paragraphs: [
      "My path began with video editing and graphic design — roughly two years of creative project work associated with Himalaya Darshan College — and has moved steadily toward full-stack development and building digital products.",
      "That background shapes how I build: I care about how a product looks and feels as much as how it works.",
    ],
    cvLabel: "DOWNLOAD CV ↗",
  },
  services: { label: "WHAT I DO", title: "Three ways I work." },
  projects: { label: "SELECTED WORK", title: "Things I've built." },
  creative: { label: "CREATIVE STUDIO", title: "Beyond code." },
  skills: { label: "SKILLS & INTERESTS", title: "Tools of the trade." },
  experience: { label: "EXPERIENCE", title: "The path so far." },
  travelTeaser: {
    label: "FIELD NOTES · TRAVEL JOURNAL",
    title: "Out there, somewhere.",
    body: "New roads, unfamiliar places, mountain trails, long journeys, and the stories worth bringing home.",
    featuredLabel: "FEATURED STORY",
    allLink: "ALL TRAVEL STORIES ↗",
  },
  travelGallery: { label: "TRAVEL PHOTOGRAPHY", title: "Frames from the road.", note: "" },
  notes: { label: "WRITING", title: "Notes from the process.", footnote: "" },
  philosophy: {
    label: "PHILOSOPHY",
    headline: "Build the system. Understand the problem. Make it simple.",
    headlineAccent: "Make it useful.",
    body: "Good software starts with understanding the problem before writing a line of code. I try to combine practical engineering with thoughtful design, so what gets built is both solid underneath and clear on the surface.",
    aside: "Sometimes the best ideas come from stepping away from the screen.",
  },
  contact: {
    heading: "Have something worth building? Let's talk.",
    body: "Tell me what you're working on, what problem you're solving, or where your next idea might lead.",
  },
  footer: {
    tagline: "Developer · Designer · Visual Editor · Traveler",
    copyright: "© 2026 Sarthak Neupane",
  },
  aboutPage: {
    label: "ABOUT",
    title: "The person behind the work.",
    metaTitle: "About",
    metaDescription:
      "About Sarthak Neupane — IT student, full-stack developer, designer and visual editor from Biratnagar, Nepal.",
  },
  workPage: {
    label: "WORK",
    title: "Built & made.",
    metaTitle: "Work",
    metaDescription:
      "Selected development projects and creative work by Sarthak Neupane: SathiPro, EZ-Bus, a PUBG Mobile championship site and creative media.",
  },
  travelPage: {
    label: "FIELD NOTES · TRAVEL JOURNAL",
    title: "Out there, somewhere.",
    body: "New roads, unfamiliar places, mountain trails, long journeys, and the stories worth bringing home.",
    galleryTitle: "Gallery",
    metaTitle: "Travel Journal",
    metaDescription: "Field notes and travel stories — treks, road trips and destinations in Nepal and beyond.",
  },
  notesPage: {
    label: "WRITING",
    title: "Notes from the process.",
    metaTitle: "Notes",
    metaDescription: "Notes from the process — writing on building software, design and travel.",
  },
  contactPage: {
    metaTitle: "Contact",
    metaDescription:
      "Get in touch with Sarthak Neupane for freelance development, design, video editing and creative collaborations.",
  },
};

export type Copy = typeof copyDefaults;
