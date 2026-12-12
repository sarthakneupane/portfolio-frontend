import type { NextConfig } from "next";

/** Hosts allowed for next/image: the API origin plus optional extras (e.g. a CDN) from IMAGE_HOSTS. */
function remoteImagePatterns() {
  const sources = [process.env.NEXT_PUBLIC_API_BASE_URL, ...(process.env.IMAGE_HOSTS ?? "").split(",")]
    .map((value) => value?.trim())
    .filter((value): value is string => Boolean(value));

  return sources.map((source) => {
    const url = new URL(source.includes("://") ? source : `https://${source}`);
    return {
      protocol: url.protocol.replace(":", "") as "http" | "https",
      hostname: url.hostname,
      port: url.port,
    };
  });
}

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: remoteImagePatterns(),
    // Next 16 refuses to optimise images from local addresses; the local Laravel dev server needs this.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
  },
  turbopack: {
    rules: {
      "*.css": {
        // Skip Next internals (e.g. next/font/google CSS modules), which must not go through Tailwind.
        condition: { not: "foreign" },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
