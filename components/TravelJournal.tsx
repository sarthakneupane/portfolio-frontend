import Link from "next/link";
import { getSite, getTravelStories } from "@/lib/api";
import { ImageSlot } from "./ImageSlot";
import { Reveal, ZoomFrame } from "./Motion";
import { TravelCard } from "./TravelCard";
import { TravelGrid } from "./TravelGrid";
import { Container, DraftTag } from "./ui";

export async function TravelFeatured() {
  const [stories, { copy }] = await Promise.all([getTravelStories(), getSite()]);
  const story = stories.find((s) => s.featured);
  if (!story) return null;
  return (
    <section className="relative overflow-hidden border-y border-border">
      <div className="relative min-h-[80vh]" data-cursor="view">
        <ImageSlot image={story.cover} sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <Container className="relative flex min-h-[80vh] flex-col justify-end pb-14 md:pb-20">
          <Reveal>
            <p className="label mb-4 !text-foreground">{copy.travelTeaser.featuredLabel} {story.draft && <DraftTag className="ml-3" />}</p>
            <h2 className="font-display text-[clamp(3rem,11vw,10rem)] font-extrabold leading-[0.9] tracking-tight">
              {story.title.toUpperCase()}
            </h2>
            <p className="mt-4 text-xl text-foreground/90">{story.subtitle}</p>
            <Link href={`/travel/${story.slug}`} className="link-arrow mt-8 inline-block text-primary">
              READ THE STORY ↗
            </Link>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}

export async function TravelIntro() {
  const { copy } = await getSite();
  const c = copy.travelTeaser;
  return (
    <Container className="pb-12 pt-24 md:pb-16 md:pt-32">
      <Reveal>
        <p className="label mb-5">{c.label}</p>
        <h2 className="font-display text-[clamp(2.5rem,8vw,7rem)] font-extrabold leading-[0.95] tracking-tight">
          {c.title}
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">{c.body}</p>
      </Reveal>
    </Container>
  );
}

/** Home-page teaser: intro, featured story and three cards. */
export async function TravelTeaser() {
  const [allStories, { copy }] = await Promise.all([getTravelStories(), getSite()]);
  const stories = allStories.slice(0, 3);
  return (
    <div id="travel">
      <TravelIntro />
      <TravelFeatured />
      <Container className="py-20 md:py-28">
        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <TravelCard key={s.slug} story={s} />
          ))}
        </div>
        <Link href="/travel" className="link-arrow mt-14 inline-block">
          {copy.travelTeaser.allLink}
        </Link>
      </Container>
    </div>
  );
}

/** Full /travel listing with working filters. */
export async function TravelListing() {
  const [stories, { travelFilters }] = await Promise.all([getTravelStories(), getSite()]);
  return (
    <Container className="py-16 md:py-24">
      <TravelGrid stories={stories} filters={travelFilters} cards={stories.map((s) => <TravelCard key={s.slug} story={s} />)} />
    </Container>
  );
}

export async function TravelGallery() {
  const { travelPhotos, copy } = await getSite();
  const c = copy.travelGallery;
  return (
    <section className="border-t border-border py-24 md:py-32">
      <Container>
        <Reveal className="mb-12">
          <p className="label mb-5">{c.label}</p>
          <h2 className="font-display text-[clamp(2rem,6vw,5rem)] font-extrabold leading-none tracking-tight">
            {c.title}
          </h2>
          {c.note && <p className="mt-4 text-sm text-muted-foreground">{c.note}</p>}
        </Reveal>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {travelPhotos.map((p) => (
            <figure key={p.id} className={p.aspect === "landscape" ? "col-span-2 md:col-span-1" : ""}>
              <ZoomFrame cursor className={p.aspect === "landscape" ? "aspect-[4/3]" : "aspect-[3/4]"}>
                <ImageSlot image={p.image} sizes="(min-width: 768px) 33vw, 50vw" />
              </ZoomFrame>
              <figcaption className="label mt-3">{p.theme}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
