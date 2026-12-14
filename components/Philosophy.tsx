import { getSite } from "@/lib/api";
import { Reveal } from "./Motion";
import { Container } from "./ui";

export async function Philosophy() {
  const { copy } = await getSite();
  const c = copy.philosophy;
  return (
    <section className="border-t border-border py-20 md:py-28">
      <Container>
        <Reveal>
          <p className="label mb-8">{c.label}</p>
          <p className="font-display text-[clamp(2.25rem,7vw,6.5rem)] font-extrabold leading-[1] tracking-tight">
            {c.headline} <span className="text-primary">{c.headlineAccent}</span>
          </p>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5 md:col-start-1">
            <p className="text-lg leading-relaxed text-muted-foreground">{c.body}</p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5 md:col-start-8">
            <p className="font-display text-2xl font-semibold leading-snug md:text-3xl">{c.aside}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
