import { getSite } from "@/lib/api";

export async function Marquee() {
  const { marqueeItems } = await getSite();
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {marqueeItems.map((item) => (
        <li
          key={item}
          className="flex items-center whitespace-nowrap font-display text-3xl font-semibold tracking-tight md:text-5xl"
        >
          <span className="px-6 md:px-10">{item}</span>
          <span className="text-primary">·</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section
      aria-label="Technologies and disciplines"
      className="group overflow-hidden border-y border-border py-6 text-muted-foreground opacity-60 transition-opacity hover:opacity-100 md:py-8"
    >
      <div className="marquee-track flex w-max group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
