import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/ArticleLayout";
import { notes } from "@/data/notes";
import { getNote, getNotes } from "@/lib/api";

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.excerpt,
    alternates: { canonical: `/notes/${slug}` },
    openGraph: { type: "article", url: `/notes/${slug}`, title: note.title, description: note.excerpt },
  };
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) notFound();
  return (
    <ArticleLayout
      article={note}
      basePath="/notes"
      backLabel="BACK TO NOTES"
      kicker={note.topic.toUpperCase()}
      siblings={await getNotes()}
    />
  );
}
