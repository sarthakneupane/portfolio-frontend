import type { SiteData } from "@/types/site";
import { copyDefaults } from "./copy";
import { education, timeline } from "./experience";
import { creativeItems } from "./projects";
import { collabAreas, marqueeItems, navLinks, site } from "./site";
import { services, skillGroups } from "./skills";
import { travelFilters, travelPhotos } from "./travel";

/** Everything `GET /api/v1/site` returns, built from the local data files. Used when the API is off or unreachable. */
export const siteFallback: SiteData = {
  site: { ...site, socials: [...site.socials] },
  navLinks: [...navLinks],
  marqueeItems: [...marqueeItems],
  collabAreas: [...collabAreas],
  education,
  timeline: [...timeline],
  skillGroups: skillGroups.map((group) => ({ title: group.title, items: [...group.items] })),
  services: [...services],
  creativeItems: [...creativeItems],
  travelFilters: [...travelFilters],
  travelPhotos: [...travelPhotos],
  copy: copyDefaults,
};
