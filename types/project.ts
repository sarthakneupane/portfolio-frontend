import type { ImageRef } from "./common";

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tech: string[];
  image: ImageRef;
  /** Only set when a real URL exists. Never invent one. */
  href?: string;
}

export interface CreativeItem {
  id: string;
  title: string;
  discipline: string;
  image: ImageRef;
  /** Tall / wide / square drives the editorial gallery rhythm. */
  shape: "tall" | "wide" | "square";
}
