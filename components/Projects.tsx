import { getProjects, getSite } from "@/lib/api";
import { ImageSlot } from "./ImageSlot";
import { Reveal, ZoomFrame } from "./Motion";
import { Container, SectionHeading } from "./ui";

export async function Projects() {
  const [projects, { copy }] = await Promise.all([getProjects(), getSite()]);
  return (
    <section id="work" className="py-24 md:py-32">
      <Container>
        <SectionHeading label={copy.projects.label} title={copy.projects.title} />
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal as="article" key={p.slug} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <ZoomFrame cursor className="aspect-[4/3]">
                <ImageSlot image={p.image} sizes="(min-width: 768px) 50vw, 100vw" />
              </ZoomFrame>
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <p className="label !text-primary">{p.category}</p>
                <span className="font-display text-sm text-muted-foreground">{p.index}</span>
              </div>
              <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">{p.title}</h3>
              <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">{p.description}</p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground/80">
                {p.highlights.map((h) => (
                  <li key={h} className="before:mr-2 before:text-primary before:content-['—']">
                    {h}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="border border-border px-3 py-1 text-xs tracking-wide">
                    {t}
                  </li>
                ))}
              </ul>
              {p.href && (
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="link-arrow mt-6 inline-block">
                  VIEW PROJECT ↗
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
