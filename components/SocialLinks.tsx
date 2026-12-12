import { getSite } from "@/lib/api";

/** Renders real links when a URL is set in the admin, otherwise an honest "soon" label. */
export async function SocialLinks({ className = "" }: { className?: string }) {
  const { site } = await getSite();
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 ${className}`}>
      {site.socials.map((s) => (
        <li key={s.label}>
          {s.url ? (
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-arrow">
              {s.label}
            </a>
          ) : (
            <span className="text-sm opacity-60" title="Link coming soon">
              {s.label} <span className="text-xs">(soon)</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
