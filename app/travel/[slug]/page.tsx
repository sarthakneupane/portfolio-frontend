import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/ArticleLayout";
import { travelStories } from "@/data/travel";
import { getTravelStories, getTravelStory } from "@/lib/api";

export function generateStaticParams() {
  return travelStories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/travel/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const story = await getTravelStory(slug);
  if (!story) return {};
  return {
    title: story.title,
    description: story.excerpt,
    alternates: { canonical: `/travel/${slug}` },
    openGraph: { type: "article", url: `/travel/${slug}`, title: story.title, description: story.excerpt },
  };
}

export default async function TravelStoryPage({ params }: PageProps<"/travel/[slug]">) {
  const { slug } = await params;
  const story = await getTravelStory(slug);
  if (!story) notFound();
  const all = await getTravelStories();
  return (
    <ArticleLayout
      article={story}
      basePath="/travel"
      backLabel="BACK TO TRAVEL JOURNAL"
      kicker={story.destination.toUpperCase()}
      siblings={all}
    />
  );
}
