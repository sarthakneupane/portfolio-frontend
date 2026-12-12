import type { Metadata } from "next";
import { TravelFeatured, TravelGallery, TravelListing } from "@/components/TravelJournal";
import { PageHeader } from "@/components/ui";
import { getSite } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const { site, copy } = await getSite();
  const page = copy.travelPage;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: "/travel" },
    openGraph: { url: "/travel", title: `${page.metaTitle} — ${site.name}` },
  };
}

export default async function TravelPage() {
  const { copy } = await getSite();
  return (
    <>
      <PageHeader label={copy.travelPage.label} title={copy.travelPage.title}>
        {copy.travelPage.body}
      </PageHeader>
      <TravelFeatured />
      <TravelListing />
      <TravelGallery />
    </>
  );
}
