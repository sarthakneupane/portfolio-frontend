import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/ArticleLayout";
import { getNote, getNotes } from "@/lib/api";

export async function generateStaticParams() {
  const params = (await getNotes()).map((n) => ({ slug: n.slug }));
  // Cache Components rejects an empty list; the page turns the placeholder into a 404.
  return params.length > 0 ? params : [{ slug: "_" }];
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
