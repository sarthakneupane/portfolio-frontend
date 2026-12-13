import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/ArticleLayout";
import { StoryGallery } from "@/components/StoryGallery";
import { getSite, getTravelStories, getTravelStory } from "@/lib/api";

export async function generateStaticParams() {
  const params = (await getTravelStories()).map((s) => ({ slug: s.slug }));
  // Cache Components rejects an empty list; the page turns the placeholder into a 404.
  return params.length > 0 ? params : [{ slug: "_" }];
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
  const [all, { copy }] = await Promise.all([getTravelStories(), getSite()]);
  return (
    <ArticleLayout
      article={story}
      basePath="/travel"
      backLabel="BACK TO TRAVEL JOURNAL"
      kicker={story.destination.toUpperCase()}
      siblings={all}
      afterContent={<StoryGallery images={story.gallery ?? []} heading={copy.travelPage.galleryTitle} title={story.title} />}
    />
  );
}
