import type { ArticleBlock } from "@/types/article";
import type { Note } from "@/types/note";

/** DRAFT PLACEHOLDERS — not published articles. Replace blocks, set `date` and `draft: false` when real. */
const body = (t: string): ArticleBlock[] => [
  { type: "heading", id: "intro", text: "Introduction" },
  { type: "paragraph", text: `[Write "${t}" here. Placeholder text — replace with your own writing.]` },
];

const note = (
  slug: string,
  title: string,
  topic: string,
  category: string,
  excerpt: string,
): Note => ({
  slug,
  title,
  topic,
  category,
  excerpt,
  readingTime: "Draft",
  draft: true,
  cover: {
    src: `/images/notes/${slug}.jpg`,
    alt: title,
    label: `Replace: public/images/notes/${slug}.jpg`,
  },
  blocks: body(title),
});

export const notes: Note[] = [
  note("building-a-service-platform-from-scratch", "Building a service platform from scratch", "Engineering", "Engineering", "Draft topic: the decisions behind SathiPro."),
  note("what-i-learned-designing-booking-systems", "What I learned designing booking systems", "Engineering", "Engineering", "Draft topic: routes, seats and schedules in EZ-Bus."),
  note("from-video-editing-to-software-development", "From video editing to software development", "Personal", "Process", "Draft topic: moving from creative tools to code."),
  note("things-i-learned-building-backend-systems", "Things I learned building backend systems", "Engineering", "Engineering", "Draft topic: backend lessons so far."),
  note("finding-inspiration-while-traveling", "Finding inspiration while traveling", "Travel", "Travel", "Draft topic: stepping away from the screen."),
  note("lessons-from-trekking-in-nepal", "Lessons from trekking in Nepal", "Travel", "Travel", "Draft topic: what the trail teaches."),
];
