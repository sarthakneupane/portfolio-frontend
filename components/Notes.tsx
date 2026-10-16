import Link from "next/link";
import { getNotes } from "@/lib/api";
import { Reveal } from "./Motion";
import { Container, DraftTag, SectionHeading } from "./ui";

export async function NotesList({ withHeading = true }: { withHeading?: boolean }) {
  const notes = await getNotes();
  return (
    <section id="notes" className="border-t border-border py-24 md:py-32">
      <Container>
        {withHeading && <SectionHeading label="WRITING" title="Notes from the process." />}
        <ul className="border-t border-border">
          {notes.map((n) => (
            <Reveal as="li" key={n.slug} className="border-b border-border">
              <Link
                href={`/notes/${n.slug}`}
                className="group grid items-baseline gap-2 py-6 md:grid-cols-12 md:gap-6"
              >
                <span className="label md:col-span-2">{n.category}</span>
                <span className="font-display text-xl font-semibold transition-colors group-hover:text-primary md:col-span-6 md:text-2xl">
                  {n.title}
                </span>
                <span className="md:col-span-2">{n.draft && <DraftTag />}</span>
                <span className="link-arrow self-start md:col-span-2 md:justify-self-end">READ ↗</span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          These are editable draft topics, not published articles. Add real writing in data/notes.ts.
        </p>
      </Container>
    </section>
  );
}
