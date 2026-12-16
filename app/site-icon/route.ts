import { siteIconResponse } from "@/lib/siteIcon";

/** Square portrait icon; also served at /favicon.ico (see rewrites in next.config.ts). */
export async function GET() {
  return siteIconResponse();
}
