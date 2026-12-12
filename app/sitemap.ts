import type { MetadataRoute } from "next";
import { getNotes, getSite, getTravelStories } from "@/lib/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ site }, travelStories, notes] = await Promise.all([getSite(), getTravelStories(), getNotes()]);
  const pages = ["", "/about", "/work", "/travel", "/notes", "/contact"].map((p) => ({
    url: `${site.url}${p}`,
  }));
  return [
    ...pages,
    ...travelStories.map((s) => ({ url: `${site.url}/travel/${s.slug}`, ...(s.date && { lastModified: s.date }) })),
    ...notes.map((n) => ({ url: `${site.url}/notes/${n.slug}`, ...(n.date && { lastModified: n.date }) })),
  ];
}
