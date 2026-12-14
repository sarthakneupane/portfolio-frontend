import { getSite } from "@/lib/api";

/** Renders only the social links that have a URL set in the admin; empty ones stay hidden. */
export async function SocialLinks({ className = "" }: { className?: string }) {
  const { site } = await getSite();
  const links = site.socials.filter((s) => s.url);

  if (links.length === 0) {
    return null;
  }

  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 ${className}`}>
      {links.map((s) => (
        <li key={s.label}>
          <a href={s.url ?? undefined} target="_blank" rel="noopener noreferrer" className="link-arrow">
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
