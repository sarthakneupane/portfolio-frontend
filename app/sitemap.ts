import type { MetadataRoute } from "next";
import { notes } from "@/data/notes";
import { site } from "@/data/site";
import { travelStories } from "@/data/travel";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/work", "/travel", "/notes", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
  }));
  return [
    ...pages,
    ...travelStories.map((s) => ({ url: `${site.url}/travel/${s.slug}`, ...(s.date && { lastModified: s.date }) })),
    ...notes.map((n) => ({ url: `${site.url}/notes/${n.slug}`, ...(n.date && { lastModified: n.date }) })),
  ];
}
