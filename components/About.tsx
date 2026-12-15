import Link from "next/link";
import { getSite } from "@/lib/api";
import { ImageSlot } from "./ImageSlot";
import { Reveal, ZoomFrame } from "./Motion";
import { Container } from "./ui";

/** Short intro used on the home page. */
export async function AboutIntro() {
  const { site, copy } = await getSite();
  const c = copy.aboutIntro;
  return (
    <section id="about" className="pb-16 pt-4 md:pb-20 md:pt-8">
      <Container className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-stretch md:gap-8">
        <Reveal className="md:col-span-7">
          <p className="label mb-6">{c.label}</p>
          <h2 className="font-display text-[clamp(2.25rem,6vw,5.5rem)] font-extrabold leading-[1] tracking-tight">
            {c.headline} <span className="text-primary">{c.headlineAccent}</span>
          </h2>
          <div className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed text-muted-foreground">
            {c.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link href="/about" className="link-arrow mt-8 inline-block">
            {c.linkLabel}
          </Link>
        </Reveal>
        {/* Three images stacked vertically; the column stretches to the full height of the text. */}
        <div className="flex flex-col gap-4 md:col-span-4 md:col-start-9">
          {site.homeImages.map((image, i) => (
            <ZoomFrame key={i} className="aspect-[16/9] md:aspect-auto md:min-h-0 md:flex-1">
              <ImageSlot image={image} sizes="(min-width: 768px) 30vw, 90vw" />
            </ZoomFrame>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Full two-column about used on /about. */
export async function AboutFull() {
  const { site, education, copy } = await getSite();
  const c = copy.aboutFull;
  return (
    <section className="pb-16 md:pb-20">
      <Container className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <ZoomFrame className="aspect-[4/5]">
            <ImageSlot image={site.aboutImage} sizes="(min-width: 768px) 40vw, 90vw" />
          </ZoomFrame>
        </div>
        <Reveal className="min-w-0 md:col-span-6 md:col-start-7">
          <p className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{c.lead}</p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            {c.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="label mt-10 break-words !text-foreground">{education}</p>
          {site.cvPath && (
            <a href={site.cvPath} download className="link-arrow mt-8 inline-block text-primary">
              {c.cvLabel}
            </a>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
