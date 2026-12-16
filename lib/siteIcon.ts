import fs from "node:fs/promises";
import path from "node:path";
import { getSite } from "@/lib/api";

const SIZE = 192;
const CACHE_CONTROL = "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800";

/** Bundled default, used only when the API has no portrait or the image can't be fetched. */
async function defaultIcon(): Promise<Response> {
  const bytes = await fs.readFile(path.join(process.cwd(), "public", "favicon-default.ico"));
  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": "image/x-icon", "Cache-Control": "public, max-age=300" },
  });
}

/**
 * Square site icon built from the About portrait in the backend. Browsers and Google only accept
 * square icons served from the site's own origin (/favicon.ico), so the portrait is cropped here.
 */
export async function siteIconResponse(): Promise<Response> {
  const { site } = await getSite();
  const src = [site.aboutImage.src, site.portrait.src].find((s): s is string => !!s && /^https?:\/\//i.test(s));
  if (!src) return defaultIcon();

  try {
    const res = await fetch(src, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!res.ok) return defaultIcon();
    const original = Buffer.from(await res.arrayBuffer());

    try {
      const { default: sharp } = await import("sharp");
      const png = await sharp(original).resize(SIZE, SIZE, { fit: "cover", position: "attention" }).png({ palette: true, quality: 85, compressionLevel: 9 }).toBuffer();
      return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png", "Cache-Control": CACHE_CONTROL } });
    } catch (error) {
      console.error("[site-icon] could not crop to a square, serving the original", error);
      return new Response(new Uint8Array(original), {
        headers: { "Content-Type": res.headers.get("content-type") ?? "image/webp", "Cache-Control": CACHE_CONTROL },
      });
    }
  } catch (error) {
    console.error("[site-icon] could not fetch the portrait", error);
    return defaultIcon();
  }
}
