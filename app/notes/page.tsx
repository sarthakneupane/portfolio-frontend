import type { Metadata } from "next";
import { NotesList } from "@/components/Notes";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Notes",
  description: "Notes from the process — writing on building software, design and travel.",
  alternates: { canonical: "/notes" },
  openGraph: { url: "/notes", title: "Notes — Sarthak Neupane" },
};

export default function NotesPage() {
  return (
    <>
      <PageHeader label="WRITING" title="Notes from the process." />
      <NotesList withHeading={false} />
    </>
  );
}
