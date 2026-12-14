import { getSite } from "@/lib/api";
import { Reveal } from "./Motion";
import { Container, SectionHeading } from "./ui";

export async function TechStack() {
  const { skillGroups, copy } = await getSite();
  return (
    <section className="border-t border-border py-16 md:py-20">
      <Container>
        <SectionHeading label={copy.skills.label} title={copy.skills.title} />
        <div className="space-y-16">
          {skillGroups.map((g) => (
            <Reveal key={g.title}>
              <h3 className="label mb-6 !text-primary">{g.title}</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 md:gap-x-10">
                {g.items.map((i) => (
                  <li
                    key={i}
                    className="font-display text-3xl font-semibold tracking-tight text-foreground/90 transition-colors hover:text-primary md:text-5xl"
                  >
                    {i}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
