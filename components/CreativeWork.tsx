import { getSite } from "@/lib/api";
import { ImageSlot } from "./ImageSlot";
import { Reveal, ZoomFrame } from "./Motion";
import { Container, SectionHeading } from "./ui";

const aspect = { tall: "aspect-[3/4]", wide: "aspect-[16/10]", square: "aspect-square" } as const;

export async function CreativeWork() {
  const { creativeItems, copy } = await getSite();
  return (
    <section id="creative" className="border-t border-border py-16 md:py-20">
      <Container>
        <SectionHeading label={copy.creative.label} title={copy.creative.title} />
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {creativeItems.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 0.08} className="group mb-6 break-inside-avoid">
              <figure>
                <ZoomFrame cursor className={aspect[c.shape]}>
                  <ImageSlot image={c.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />
                </ZoomFrame>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="font-display text-lg font-semibold">{c.title}</span>
                  <span className="label">{c.discipline}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
