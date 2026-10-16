import Link from "next/link";
import { site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";

const links = [
  { label: "Work", href: "/work" },
  { label: "Travel", href: "/travel" },
  { label: "Notes", href: "/notes" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-black">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 md:grid-cols-2 md:px-8">
        <div>
          <p className="font-display text-2xl font-extrabold tracking-tight">SARTHAK NEUPANE</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Developer · Designer · Visual Editor · Traveler
          </p>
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
        © 2026 Sarthak Neupane
      </div>
    </footer>
  );
}
