import Link from "next/link";
import { getSite } from "@/lib/api";
import { SocialLinks } from "./SocialLinks";

export async function Footer() {
  const { site, navLinks, copy } = await getSite();
  const links = navLinks.filter((l) => l.href !== "/");

  return (
    <footer className="border-t border-border bg-black">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 md:grid-cols-2 md:px-8">
        <div>
          <p className="font-display text-2xl font-extrabold tracking-tight">{site.name.toUpperCase()}</p>
          <p className="mt-2 text-sm text-muted-foreground">{copy.footer.tagline}</p>
          <a href={`mailto:${site.email}`} className="link-arrow mt-6 inline-block">
            {site.email}
          </a>
        </div>
        <div className="space-y-6 md:text-right">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks className="md:justify-end" />
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        {copy.footer.copyright}
      </div>
    </footer>
  );
}
