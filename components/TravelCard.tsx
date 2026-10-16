import Link from "next/link";
import type { TravelStory } from "@/types/travel";
import { ImageSlot } from "./ImageSlot";
import { Reveal, ZoomFrame } from "./Motion";
import { DraftTag } from "./ui";

export function TravelCard({ story }: { story: TravelStory }) {
  const date = story.date
    ? new Date(story.date).toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "numeric" })
    : null;
  return (
    <Reveal as="article" className="group">
      <Link href={`/travel/${story.slug}`} className="block">
        <ZoomFrame cursor className="aspect-[4/5]">
          <ImageSlot image={story.cover} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
        </ZoomFrame>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="label !text-primary">{story.destination}</span>
          {story.draft && <DraftTag />}
        </div>
        <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight transition-colors group-hover:text-primary">
          {story.title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{story.excerpt}</p>
        <p className="label mt-4 !normal-case !tracking-wide">
          {story.category} · {story.readingTime === "Draft" ? "Reading time TBD" : story.readingTime}
          {date && ` · ${date}`}
        </p>
        <span className="link-arrow mt-5 inline-block">READ STORY ↗</span>
      </Link>
    </Reveal>
  );
}
