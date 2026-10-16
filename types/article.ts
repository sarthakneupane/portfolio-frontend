import type { ImageRef } from "./common";

export type ArticleBlock =
  | { type: "heading"; id: string; text: string }
  | { type: "paragraph"; text: string }
  | { type: "image"; image: ImageRef; caption?: string }
  | { type: "quote"; text: string }
  | { type: "route"; title: string; stages: { label: string; detail: string }[] }
  | { type: "tips"; title: string; items: string[] };

export interface ArticleBase {
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  category: string;
  /** ISO date. Omit until a real publication date exists. */
  date?: string;
  readingTime: string;
  cover: ImageRef;
  /** Placeholder content that must be replaced before publishing. */
  draft: boolean;
  blocks: ArticleBlock[];
}
