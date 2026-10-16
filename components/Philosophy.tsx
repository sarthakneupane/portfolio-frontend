import { Reveal } from "./Motion";
import { Container } from "./ui";

export function Philosophy() {
  return (
    <section className="border-t border-border py-28 md:py-44">
      <Container>
        <Reveal>
          <p className="label mb-8">PHILOSOPHY</p>
          <p className="font-display text-[clamp(2.25rem,7vw,6.5rem)] font-extrabold leading-[1] tracking-tight">
            Build the system. Understand the problem. Make it simple. <span className="text-primary">Make it useful.</span>
          </p>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5 md:col-start-1">
            <p className="text-lg leading-relaxed text-muted-foreground">
              Good software starts with understanding the problem before writing a line of code. I try to combine
              practical engineering with thoughtful design, so what gets built is both solid underneath and clear on
              the surface.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5 md:col-start-8">
            <p className="font-display text-2xl font-semibold leading-snug md:text-3xl">
              Sometimes the best ideas come from stepping away from the screen.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
