import type { Metadata } from "next";
import { NotesList } from "@/components/Notes";
import { PageHeader } from "@/components/ui";
import { getSite } from "@/lib/api";

export async function generateMetadata(): Promise<Metadata> {
  const { site, copy } = await getSite();
  const page = copy.notesPage;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: "/notes" },
    openGraph: { url: "/notes", title: `${page.metaTitle} — ${site.name}` },
  };
}

export default async function NotesPage() {
  const { copy } = await getSite();
  return (
    <>
      <PageHeader label={copy.notesPage.label} title={copy.notesPage.title} />
      <NotesList withHeading={false} />
    </>
  );
}
