import { collabAreas, site } from "@/data/site";
import { Reveal } from "./Motion";
import { SocialLinks } from "./SocialLinks";
import { Container } from "./ui";

export function Contact() {
  return (
    <section id="contact" className="bg-primary text-primary-foreground">
      <Container className="py-24 md:py-36">
        <Reveal>
          <h2 className="font-display text-[clamp(2.5rem,9vw,8.5rem)] font-extrabold leading-[0.95] tracking-tight">
            Have something worth building? Let&apos;s talk.
          </h2>
          <p className="mt-8 max-w-xl text-lg">
            Tell me what you&apos;re working on, what problem you&apos;re solving, or where your next idea might lead.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {collabAreas.map((a) => (
            <li key={a} className="border-t border-primary-foreground/40 pt-3 text-sm font-medium">
              {a}
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <a
            href={`mailto:${site.email}`}
            className="font-display text-2xl font-extrabold underline decoration-2 underline-offset-8 md:text-4xl"
          >
            {site.email}
          </a>
          <SocialLinks />
        </div>
      </Container>
    </section>
  );
}
