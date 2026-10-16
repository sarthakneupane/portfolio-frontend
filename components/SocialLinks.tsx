import { site } from "@/data/site";

/** Renders real links when `url` is set in data/site.ts, otherwise an honest "soon" label. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 ${className}`}>
      {site.socials.map((s) => (
        <li key={s.label}>
          {s.url ? (
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-arrow">
              {s.label}
            </a>
          ) : (
            <span className="text-sm opacity-60" title="Add the URL in data/site.ts">
              {s.label} <span className="text-xs">(soon)</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
