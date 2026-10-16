import { timeline } from "@/data/experience";
import { Reveal } from "./Motion";
import { Container, SectionHeading } from "./ui";

export function Experience() {
  return (
    <section className="border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading label="EXPERIENCE" title="The path so far." />
        <ol className="border-t border-border">
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.title} className="grid gap-3 border-b border-border py-8 md:grid-cols-12 md:gap-8">
              <span className="label md:col-span-1">0{i + 1}</span>
              <h3 className="font-display text-2xl font-semibold md:col-span-4">{t.title}</h3>
              <p className="text-muted-foreground md:col-span-6 md:col-start-7">{t.detail}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
