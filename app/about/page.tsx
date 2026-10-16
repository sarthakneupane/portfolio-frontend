import type { Metadata } from "next";
import { AboutFull } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Philosophy } from "@/components/Philosophy";
import { TechStack } from "@/components/TechStack";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sarthak Neupane — IT student, full-stack developer, designer and visual editor from Biratnagar, Nepal.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About — Sarthak Neupane" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader label="ABOUT" title="The person behind the work." />
      <AboutFull />
      <Experience />
      <TechStack />
      <Philosophy />
    </>
  );
}
