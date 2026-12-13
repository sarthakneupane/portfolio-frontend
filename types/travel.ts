import type { ArticleBase } from "./article";
import type { ImageRef } from "./common";

export type TravelCategory =
  | "Trekking"
  | "Nepal"
  | "Road Trips"
  | "Travel Guides"
  | "Personal Journals";

export interface TravelStory extends ArticleBase {
  destination: string;
  /** A story can belong to several filter categories. */
  categories: TravelCategory[];
  featured?: boolean;
  gallery?: ImageRef[];
}

export interface TravelPhoto {
  id: string;
  theme: string;
  image: ImageRef;
  aspect: "portrait" | "landscape";
  gallery?: ImageRef[];
}
