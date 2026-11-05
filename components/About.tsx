import Link from "next/link";
import { education } from "@/data/experience";
import { site } from "@/data/site";
import { ImageSlot } from "./ImageSlot";
import { Reveal, ZoomFrame } from "./Motion";
import { Container } from "./ui";

/** Short intro used on the home page. */
export function AboutIntro() {
  return (
    <section id="about" className="py-24 md:py-40">
      <Container className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-7">
          <p className="label mb-6">A LITTLE ABOUT ME</p>
          <h2 className="font-display text-[clamp(2.25rem,6vw,5.5rem)] font-extrabold leading-[1] tracking-tight">
            Curious by nature. Creative by practice. <span className="text-primary">Technical by choice.</span>
          </h2>
          <div className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              I&apos;m an IT student and multi-disciplinary creator from Biratnagar, Nepal. My interests span
              software development, interface design, video editing, graphic design, and travel.
            </p>
            <p>
              I enjoy solving practical problems, learning new technologies, visiting new places, and turning
              ideas into tangible projects.
            </p>
          </div>
          <Link href="/about" className="link-arrow mt-8 inline-block">
            MORE ABOUT ME ↗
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
export function AboutFull() {
  return (
    <section className="pb-24 md:pb-32">
      <Container className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <ZoomFrame className="aspect-[4/5]">
            <ImageSlot image={site.portrait} sizes="(min-width: 768px) 40vw, 90vw" />
          </ZoomFrame>
        </div>
        <Reveal className="md:col-span-6 md:col-start-7">
          <p className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            I&apos;m Sarthak Neupane, an IT student and multidisciplinary creator based in Biratnagar, Nepal.
          </p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              My path began with video editing and graphic design — roughly two years of creative project work
              associated with Himalaya Darshan College — and has moved steadily toward full-stack development and
              building digital products.
            </p>
            <p>
              That background shapes how I build: I care about how a product looks and feels as much as how it works.
            </p>
          </div>
          <p className="label mt-10 !text-foreground">{education}</p>
          <a href={site.cvPath} download className="link-arrow mt-8 inline-block text-primary">
            DOWNLOAD CV ↗
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
