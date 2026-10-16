import type { Metadata } from "next";
import { TravelFeatured, TravelGallery, TravelListing } from "@/components/TravelJournal";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Travel Journal",
  description: "Field notes and travel stories — treks, road trips and destinations in Nepal and beyond.",
  alternates: { canonical: "/travel" },
  openGraph: { url: "/travel", title: "Travel Journal — Sarthak Neupane" },
};

export default function TravelPage() {
  return (
    <>
      <PageHeader label="FIELD NOTES · TRAVEL JOURNAL" title="Out there, somewhere.">
        New roads, unfamiliar places, mountain trails, long journeys, and the stories worth bringing home.
      </PageHeader>
      <TravelFeatured />
      <TravelListing />
      <TravelGallery />
    </>
  );
}
