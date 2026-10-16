import type { ArticleBlock } from "@/types/article";
import type { TravelPhoto, TravelStory } from "@/types/travel";

/**
 * ALL STORIES BELOW ARE DRAFT PLACEHOLDERS (draft: true).
 * No dates, costs or first-person experiences have been invented.
 * Replace the `[Write ...]` prompts with real writing and drop photos into
 * public/images/travel/. Set `date` and `draft: false` when publishing.
 */

const draftBody = (topic: string): ArticleBlock[] => [
  { type: "heading", id: "overview", text: "Overview" },
  {
    type: "paragraph",
    text: `[Write the opening of "${topic}" here. This is placeholder text — replace it with your own words.]`,
  },
  { type: "heading", id: "story", text: "The story" },
  {
    type: "paragraph",
    text: "[Write the main story here. Add paragraphs, photos with captions, and tips as blocks in data/travel.ts.]",
  },
];

const cover = (file: string, alt: string) => ({
  src: `/images/travel/${file}`,
  alt,
  label: `Replace: public/images/travel/${file}`,
});

export const travelStories: TravelStory[] = [
  {
    slug: "langtang-valley-into-the-mountains",
    title: "Langtang Valley: Into the Mountains",
    subtitle: "A journey into the mountains of Nepal",
    destination: "Langtang Valley, Nepal",
    excerpt:
      "From Biratnagar toward Kathmandu, by bus to Syabrubesi, then on foot up the valley to Kyanjin Gompa and Kyanjin Ri.",
    category: "Trekking",
    categories: ["Trekking", "Nepal", "Personal Journals"],
    readingTime: "Draft",
    cover: cover("langtang-cover.jpg", "Mountain landscape in Langtang Valley, Nepal"),
    featured: true,
    draft: true,
    blocks: [
      { type: "heading", id: "overview", text: "Overview" },
      {
        type: "paragraph",
        text: "[Write your introduction to the Langtang Valley trek here — why you went, what you expected.]",
      },
      { type: "heading", id: "route", text: "The route" },
      {
        type: "route",
        title: "Route outline",
        stages: [
          { label: "Biratnagar → Kathmandu", detail: "[Add how you travelled, and what the road was like.]" },
          { label: "Kathmandu → Syabrubesi", detail: "[Add details of the bus journey.]" },
          { label: "Riverside trail", detail: "[Describe the riverside sections of the route.]" },
          { label: "Trek to Langtang Valley", detail: "[Add the stages you walked and where you stayed.]" },
          { label: "Kyanjin Gompa", detail: "[Write about visiting Kyanjin Gompa.]" },
          { label: "Kyanjin Ri", detail: "[Write about exploring Kyanjin Ri — only what you actually did.]" },
        ],
      },
      {
        type: "image",
        image: cover("langtang-trail.jpg", "Trail along the river toward Langtang Valley"),
        caption: "[Caption: replace with a real photograph and caption.]",
      },
      { type: "heading", id: "diary", text: "Travel diary" },
      {
        type: "paragraph",
        text: "[Day-by-day diary goes here. Add a heading per day and your own notes and photos.]",
      },
      {
        type: "tips",
        title: "Trip details & tips",
        items: [
          "[Add dates once confirmed]",
          "[Add costs only if you have the real figures]",
          "[Add packing and permit notes you actually used]",
        ],
      },
    ],
  },
  {
    slug: "the-long-road-from-biratnagar",
    title: "The Long Road from Biratnagar",
    destination: "Biratnagar to Kathmandu",
    excerpt: "Notes on the long road west — the buses, the stops, and the slow start to a journey.",
    category: "Road Trips",
    categories: ["Road Trips", "Nepal", "Personal Journals"],
    readingTime: "Draft",
    cover: cover("long-road.jpg", "A highway in Nepal"),
    draft: true,
    blocks: draftBody("The Long Road from Biratnagar"),
  },
  {
    slug: "a-weekend-somewhere-new",
    title: "A Weekend Somewhere New",
    destination: "To be decided",
    excerpt: "A short escape, an unfamiliar place, and what two days can change.",
    category: "Personal Journals",
    categories: ["Personal Journals", "Road Trips"],
    readingTime: "Draft",
    cover: cover("weekend-new.jpg", "A new place discovered on a weekend trip"),
    draft: true,
    blocks: draftBody("A Weekend Somewhere New"),
  },
  {
    slug: "things-the-mountains-teach-you",
    title: "Things the Mountains Teach You",
    destination: "The Himalaya",
    excerpt: "Patience, pace and perspective — reflections from time on the trail.",
    category: "Personal Journals",
    categories: ["Personal Journals", "Trekking"],
    readingTime: "Draft",
    cover: cover("mountains-teach.jpg", "Mountain ridge at dawn"),
    draft: true,
    blocks: draftBody("Things the Mountains Teach You"),
  },
  {
    slug: "a-guide-to-planning-a-trek-in-nepal",
    title: "A Guide to Planning a Trek in Nepal",
    destination: "Nepal",
    excerpt: "A practical planning guide: routes, permits, packing and what to think about first.",
    category: "Travel Guides",
    categories: ["Travel Guides", "Trekking", "Nepal"],
    readingTime: "Draft",
    cover: cover("trek-guide.jpg", "Trekkers on a trail in Nepal"),
    draft: true,
    blocks: [
      ...draftBody("A Guide to Planning a Trek in Nepal"),
      {
        type: "tips",
        title: "Planning checklist",
        items: ["[Add your own checklist items]"],
      },
    ],
  },
  {
    slug: "notes-from-the-road",
    title: "Notes from the Road",
    destination: "Various",
    excerpt: "Small observations, half-formed thoughts and moments collected while travelling.",
    category: "Personal Journals",
    categories: ["Personal Journals"],
    readingTime: "Draft",
    cover: cover("notes-road.jpg", "View from a moving vehicle on a mountain road"),
    draft: true,
    blocks: draftBody("Notes from the Road"),
  },
];

export const travelFilters = [
  "All Stories",
  "Trekking",
  "Nepal",
  "Road Trips",
  "Travel Guides",
  "Personal Journals",
] as const;

const photo = (id: string, theme: string, aspect: TravelPhoto["aspect"]): TravelPhoto => ({
  id,
  theme,
  aspect,
  image: {
    src: `/images/travel/gallery/${id}.jpg`,
    alt: `${theme} — travel photography placeholder`,
    label: `Replace: public/images/travel/gallery/${id}.jpg`,
  },
});

export const travelPhotos: TravelPhoto[] = [
  photo("trekking-landscape", "Trekking landscapes", "landscape"),
  photo("mountain-view", "Mountain views", "portrait"),
  photo("road", "Roads", "landscape"),
  photo("local-places", "Local places", "portrait"),
  photo("architecture", "Architecture", "portrait"),
  photo("moments", "Moments", "landscape"),
];
