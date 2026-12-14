import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { CreativeWork } from "@/components/CreativeWork";
import { Projects } from "@/components/Projects";
import { PageHeader } from "@/components/ui";
import { getSite } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const { site, copy } = await getSite();
  const page = copy.workPage;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: "/work" },
    openGraph: { url: "/work", title: `${page.metaTitle} — ${site.name}` },
  };
}

export default async function WorkPage() {
  const { copy } = await getSite();
  return (
    <>
      <PageHeader label={copy.workPage.label} title={copy.workPage.title} />
      <Projects showHeading={false} />
      <CreativeWork />
      <Contact />
    </>
  );
}
