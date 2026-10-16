import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { CreativeWork } from "@/components/CreativeWork";
import { Projects } from "@/components/Projects";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected development projects and creative work by Sarthak Neupane: SathiPro, EZ-Bus, a PUBG Mobile championship site and creative media.",
  alternates: { canonical: "/work" },
  openGraph: { url: "/work", title: "Work — Sarthak Neupane" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader label="WORK" title="Built & made." />
      <Projects />
      <CreativeWork />
      <Contact />
    </>
  );
}
