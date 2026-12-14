import { getSite } from "@/lib/api";
import { Reveal } from "./Motion";
import { SocialLinks } from "./SocialLinks";
import { MessageForm } from "./MessageForm";
import { Container } from "./ui";

export async function Contact() {
  const { site, collabAreas, copy } = await getSite();
  return (
    <section id="contact" className="bg-primary text-primary-foreground">
      <Container className="py-16 md:py-24">
        <Reveal>
          <h2 className="font-display text-[clamp(2.5rem,9vw,8.5rem)] font-extrabold leading-[0.95] tracking-tight">
            {copy.contact.heading}
          </h2>
          <p className="mt-8 max-w-xl text-lg">{copy.contact.body}</p>
        </Reveal>
        <ul className="mt-12 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {collabAreas.map((a) => (
            <li key={a} className="border-t border-primary-foreground/40 pt-3 text-sm font-medium">
              {a}
            </li>
          ))}
        </ul>
        <div className="mt-16 max-w-3xl">
          <h3 className="mb-6 font-display text-3xl font-extrabold tracking-tight md:text-4xl">Leave a message</h3>
          <MessageForm email={site.email} />
        </div>
        <div className="mt-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <a
            href={`mailto:${site.email}`}
            className="font-display text-lg font-extrabold underline decoration-2 underline-offset-8 [overflow-wrap:anywhere] sm:text-2xl md:text-4xl"
          >
            {site.email}
          </a>
          <SocialLinks />
        </div>
      </Container>
    </section>
  );
}
