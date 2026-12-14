import type { Copy } from "@/data/copy";
import type { ImageRef } from "./common";
import type { CreativeItem } from "./project";
import type { TravelPhoto } from "./travel";

export interface SiteInfo {
  name: string;
  shortName: string;
  title: string;
  description: string;
  url: string;
  email: string;
  location: string;
  cvPath: string | null;
  portrait: ImageRef;
  /** The three stacked images on the home page (Admin → Page content). */
  homeImages: readonly ImageRef[];
  /** Image on the About page (Admin → Page content). */
  aboutImage: ImageRef;
  /** `url: null` renders as "coming soon" instead of a dead link. */
  socials: { label: string; url: string | null }[];
}

export interface Service {
  index: string;
  title: string;
  body: string;
  tech: string;
  cta: string;
  href: string;
}

/** Shape of `GET /api/v1/site`, after merging over the local fallback. */
export interface SiteData {
  site: SiteInfo;
  navLinks: { label: string; href: string }[];
  marqueeItems: string[];
  collabAreas: string[];
  education: string;
  timeline: { title: string; detail: string }[];
  skillGroups: { title: string; items: string[] }[];
  services: Service[];
  creativeItems: CreativeItem[];
  travelFilters: string[];
  travelPhotos: TravelPhoto[];
  copy: Copy;
}
