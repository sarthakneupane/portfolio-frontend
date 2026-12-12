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
    <section id="about" className="py-24 md:py-40">
      <Container className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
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
        <div className="md:col-span-4 md:col-start-9">
          <ZoomFrame className="aspect-[4/5]">
            <ImageSlot image={site.portrait2} sizes="(min-width: 768px) 30vw, 90vw" />
          </ZoomFrame>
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
    <section className="pb-24 md:pb-32">
      <Container className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <ZoomFrame className="aspect-[4/5]">
            <ImageSlot image={site.portrait} sizes="(min-width: 768px) 40vw, 90vw" />
          </ZoomFrame>
        </div>
        <Reveal className="md:col-span-6 md:col-start-7">
          <p className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{c.lead}</p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            {c.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="label mt-10 !text-foreground">{education}</p>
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
