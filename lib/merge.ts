import type { ImageRef } from "@/types/common";
import type { SiteData } from "@/types/site";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const text = (value: unknown, fallback: string): string =>
  typeof value === "string" && value.trim() !== "" ? value : fallback;

/** An API list wins even when empty, so the admin can really remove every item. */
const list = <T>(value: unknown, fallback: T[]): T[] => (Array.isArray(value) ? (value as T[]) : fallback);

function image(value: unknown, fallback: ImageRef): ImageRef {
  if (isRecord(value) && typeof value.src === "string" && value.src !== "" && typeof value.alt === "string") {
    return { src: value.src, alt: value.alt, ...(typeof value.label === "string" && { label: value.label }) };
  }
  return fallback;
}

/** Per-field merge of API copy over the defaults; blank, missing or wrong-typed API values keep the default. */
export function mergeCopy<T extends Record<string, Record<string, string | string[]>>>(
  defaults: T,
  incoming: unknown,
): T {
  const result: Record<string, Record<string, string | string[]>> = {};

  for (const [section, fields] of Object.entries(defaults)) {
    const rawSection = isRecord(incoming) ? incoming[section] : undefined;
    const sectionIn = isRecord(rawSection) ? rawSection : {};
    result[section] = {};

    for (const [field, fallback] of Object.entries(fields)) {
      const value = sectionIn[field];
      if (Array.isArray(fallback)) {
        const valid =
          Array.isArray(value) && value.length > 0 && value.every((v) => typeof v === "string" && v.trim() !== "");
        result[section][field] = valid ? (value as string[]) : fallback;
      } else {
        result[section][field] = text(value, fallback);
      }
    }
  }

  return result as T;
}

/** Merge a `GET /site` payload over the local fallback. A payload that is not an object returns the fallback itself. */
export function mergeSite(fallback: SiteData, incoming: unknown): SiteData {
  if (!isRecord(incoming)) return fallback;
  const s = isRecord(incoming.site) ? incoming.site : {};
  const base = fallback.site;

  return {
    site: {
      name: text(s.name, base.name),
      shortName: text(s.shortName, base.shortName),
      title: text(s.title, base.title),
      description: text(s.description, base.description),
      url: text(s.url, base.url),
      email: text(s.email, base.email),
      location: text(s.location, base.location),
      cvPath: typeof s.cvPath === "string" && s.cvPath !== "" ? s.cvPath : base.cvPath,
      portrait: image(s.portrait, base.portrait),
      homeImages: base.homeImages.map((fallbackImage, i) =>
        image(Array.isArray(s.homeImages) ? s.homeImages[i] : undefined, fallbackImage),
      ),
      aboutImage: image(s.aboutImage, base.aboutImage),
      socials: list(s.socials, base.socials),
    },
    navLinks: list(incoming.navLinks, fallback.navLinks),
    marqueeItems: list(incoming.marqueeItems, fallback.marqueeItems),
    collabAreas: list(incoming.collabAreas, fallback.collabAreas),
    education: text(incoming.education, fallback.education),
    timeline: list(incoming.timeline, fallback.timeline),
    skillGroups: list(incoming.skillGroups, fallback.skillGroups),
    services: list(incoming.services, fallback.services),
    creativeItems: list(incoming.creativeItems, fallback.creativeItems),
    travelFilters: list(incoming.travelFilters, fallback.travelFilters),
    travelPhotos: list(incoming.travelPhotos, fallback.travelPhotos),
    copy: mergeCopy(fallback.copy, incoming.copy),
  };
}

/** "Sarthak Neupane" → ["Sarthak", "Neupane"]; a single word returns an empty second part. */
export function splitName(name: string): [string, string] {
  const [first = "", ...rest] = name.trim().split(/\s+/);
  return [first, rest.join(" ")];
}
