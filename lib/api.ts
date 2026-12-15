import { cacheLife, cacheTag } from "next/cache";
import { notes } from "@/data/notes";
import { projects } from "@/data/projects";
import { siteFallback } from "@/data/siteFallback";
import { travelStories } from "@/data/travel";
import { mergeSite } from "@/lib/merge";
import type { Note } from "@/types/note";
import type { Project } from "@/types/project";
import type { SiteData } from "@/types/site";
import type { TravelStory } from "@/types/travel";

/**
 * Laravel API base URL including the version prefix, e.g. http://localhost:8000/api/v1.
 * When unset (the default), NO network requests are made and the local data files are used.
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");

/** Max time to wait for the API before treating it as unreachable and falling back to local data. */
const REQUEST_TIMEOUT_MS = 5000;

/**
 * Cache lifetimes. A failed API call is served from local fallback data, so it must only be cached very
 * briefly: otherwise one timeout/5xx pins the default (non-backend) content, including images, for the
 * whole success lifetime. `expire` stays above 5 minutes so Next doesn't treat the entry as short-lived.
 */
const CACHE_OK = { revalidate: 300, expire: 3600 };
const CACHE_FAILED = { revalidate: 15, expire: 600 };

type ApiResult = { ok: true; data: unknown } | { ok: false; status: number };

async function request(path: string): Promise<ApiResult> {
  if (!API_BASE_URL) return { ok: false, status: 0 };
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) {
      if (res.status !== 404) console.error(`[api] GET ${path} → ${res.status}`);
      return { ok: false, status: res.status };
    }
    const json = await res.json();
    return { ok: true, data: json.data ?? json };
  } catch (error) {
    console.error(`[api] GET ${path} failed`, error);
    return { ok: false, status: 0 };
  }
}

/** Site-wide content: info, navigation, skills, services, timeline, gallery data and page copy. */
export async function getSite(): Promise<SiteData> {
  "use cache";
  cacheTag("site");

  const res = await request("/site");
  cacheLife(res.ok ? CACHE_OK : CACHE_FAILED);
  return res.ok ? mergeSite(siteFallback, res.data) : siteFallback;
}

export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag("projects");

  const res = await request("/projects");
  cacheLife(res.ok ? CACHE_OK : CACHE_FAILED);
  return res.ok && Array.isArray(res.data) ? (res.data as Project[]) : projects;
}

export async function getTravelStories(): Promise<TravelStory[]> {
  "use cache";
  cacheTag("articles");

  const res = await request("/travel");
  cacheLife(res.ok ? CACHE_OK : CACHE_FAILED);
  return res.ok && Array.isArray(res.data) ? (res.data as TravelStory[]) : travelStories.filter((s) => !s.draft);
}

export async function getNotes(): Promise<Note[]> {
  "use cache";
  cacheTag("articles");

  const res = await request("/notes");
  cacheLife(res.ok ? CACHE_OK : CACHE_FAILED);
  return res.ok && Array.isArray(res.data) ? (res.data as Note[]) : notes.filter((n) => !n.draft);
}

/** A 404 from the API means hidden or unknown: never fall back to local data for it. */
export async function getTravelStory(slug: string): Promise<TravelStory | undefined> {
  "use cache";
  cacheTag("articles");

  const res = await request(`/travel/${encodeURIComponent(slug)}`);
  // A 404 is a real answer (hidden/unknown), so it caches normally; only transport/5xx failures are short.
  cacheLife(res.ok || res.status === 404 ? CACHE_OK : CACHE_FAILED);
  if (res.ok) return res.data as TravelStory;
  if (res.status === 404) return undefined;
  return travelStories.find((s) => s.slug === slug && !s.draft);
}

export async function getNote(slug: string): Promise<Note | undefined> {
  "use cache";
  cacheTag("articles");

  const res = await request(`/notes/${encodeURIComponent(slug)}`);
  // A 404 is a real answer (hidden/unknown), so it caches normally; only transport/5xx failures are short.
  cacheLife(res.ok || res.status === 404 ? CACHE_OK : CACHE_FAILED);
  if (res.ok) return res.data as Note;
  if (res.status === 404) return undefined;
  return notes.find((n) => n.slug === slug && !n.draft);
}
