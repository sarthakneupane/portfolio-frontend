import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { getSite } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const { site, copy } = await getSite();
  const page = copy.contactPage;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: "/contact" },
    openGraph: { url: "/contact", title: `${page.metaTitle} — ${site.name}` },
  };
}

export default function ContactPage() {
  return (
    <div className="pt-[72px]">
      <Contact />
    </div>
  );
}
