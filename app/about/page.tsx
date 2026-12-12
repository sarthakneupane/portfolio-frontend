import type { Metadata } from "next";
import { AboutFull } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Philosophy } from "@/components/Philosophy";
import { TechStack } from "@/components/TechStack";
import { PageHeader } from "@/components/ui";
import { getSite } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const { site, copy } = await getSite();
  const page = copy.aboutPage;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: "/about" },
    openGraph: { url: "/about", title: `${page.metaTitle} — ${site.name}` },
  };
}

export default async function AboutPage() {
  const { copy } = await getSite();
  return (
    <>
      <PageHeader label={copy.aboutPage.label} title={copy.aboutPage.title} />
      <AboutFull />
      <Experience />
      <TechStack />
      <Philosophy />
    </>
  );
}
