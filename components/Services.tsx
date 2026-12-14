import Link from "next/link";
import { getSite } from "@/lib/api";
import { Reveal } from "./Motion";
import { Container, SectionHeading } from "./ui";

export async function Services() {
  const { services, copy } = await getSite();
  return (
    <section className="border-t border-border py-16 md:py-20">
      <Container>
        <SectionHeading label={copy.services.label} title={copy.services.title} />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-px border border-border bg-border md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.index} delay={i * 0.1} className="flex flex-col bg-background p-8 md:p-10">
              <span className="font-display text-sm font-semibold text-primary">{s.index} —</span>
              <h3 className="mt-6 break-words font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{s.title}</h3>
              <p className="mt-5 leading-relaxed text-muted-foreground">{s.body}</p>
              <p className="label mt-6 !normal-case !tracking-wide">{s.tech}</p>
              <Link href={s.href} className="link-arrow mt-auto self-start pt-10">
                {s.cta}
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
