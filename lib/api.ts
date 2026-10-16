import { notes } from "@/data/notes";
import { projects } from "@/data/projects";
import { travelStories } from "@/data/travel";
import type { Note } from "@/types/note";
import type { Project } from "@/types/project";
import type { TravelStory } from "@/types/travel";

/**
 * Future Laravel 13 REST API base URL, e.g. https://api.example.com/api
 * When unset (the default), NO network requests are made and local data is used.
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");

async function fromApi<T>(path: string, fallback: T): Promise<T> {
  if (!API_BASE_URL) return fallback;
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, { headers: { Accept: "application/json" } });
    if (!res.ok) return fallback;
    const json = await res.json();
    return (json.data ?? json) as T;
  } catch {
    return fallback;
  }
}

export const getProjects = () => fromApi<Project[]>("/projects", projects);
export const getTravelStories = () => fromApi<TravelStory[]>("/travel", travelStories);
export const getNotes = () => fromApi<Note[]>("/notes", notes);

export async function getTravelStory(slug: string) {
  return (await getTravelStories()).find((s) => s.slug === slug);
}
export async function getNote(slug: string) {
  return (await getNotes()).find((n) => n.slug === slug);
}
