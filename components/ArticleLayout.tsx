import Link from "next/link";
import type { ReactNode } from "react";
import { getSite } from "@/lib/api";
import type { ArticleBase, ArticleBlock } from "@/types/article";
import { ImageSlot } from "./ImageSlot";
import { Reveal, ZoomFrame } from "./Motion";
import { Container, DraftTag } from "./ui";

interface Props {
  article: ArticleBase;
  basePath: "/travel" | "/notes";
  backLabel: string;
  kicker?: string;
  siblings: ArticleBase[];
  afterContent?: ReactNode;
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 id={block.id} className="mb-6 mt-16 scroll-mt-28 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
          {block.text}
        </h2>
      );
    case "paragraph":
      return <p className="mb-6 text-lg leading-[1.8] text-foreground/85">{block.text}</p>;
    case "quote":
      return (
        <blockquote className="my-12 border-l-2 border-primary pl-6 font-display text-2xl font-semibold leading-snug md:text-3xl">
          {block.text}
        </blockquote>
      );
    case "image":
      return (
        <figure className="my-12 lg:-mx-16">
          <ZoomFrame className="aspect-[16/10]">
            <ImageSlot image={block.image} sizes="(min-width: 1024px) 1000px, 100vw" />
          </ZoomFrame>
          {block.caption && <figcaption className="mt-3 text-sm text-muted-foreground">{block.caption}</figcaption>}
        </figure>
      );
    case "route":
      return (
        <div className="my-12 border border-border bg-card p-6 md:p-8">
          <h3 className="label mb-6 !text-primary">{block.title}</h3>
          <ol className="space-y-6">
            {block.stages.map((s, i) => (
              <li key={s.label} className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="font-display text-sm font-semibold text-primary">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-display text-xl font-semibold">{s.label}</p>
                  <p className="mt-1 text-muted-foreground">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      );
    case "tips":
      return (
        <aside className="my-12 border border-border p-6 md:p-8">
          <h3 className="label mb-4 !text-primary">{block.title}</h3>
          <ul className="space-y-3">
            {block.items.map((t) => (
              <li key={t} className="before:mr-3 before:text-primary before:content-['—']">
                {t}
              </li>
            ))}
          </ul>
        </aside>
      );
  }
}

function formatDate(iso?: string) {
  return iso ? new Date(iso).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" }) : null;
}

export async function ArticleLayout({ article, basePath, backLabel, kicker, siblings, afterContent }: Props) {
  const { site } = await getSite();
  const headings = article.blocks.filter((b): b is Extract<ArticleBlock, { type: "heading" }> => b.type === "heading");
  const idx = siblings.findIndex((s) => s.slug === article.slug);
  const prev = idx > 0 ? siblings[idx - 1] : undefined;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : undefined;
  const related = siblings.filter((s) => s.slug !== article.slug && s.category === article.category).slice(0, 3);
  const fallbackRelated = related.length ? related : siblings.filter((s) => s.slug !== article.slug).slice(0, 3);
  const url = `${site.url}${basePath}/${article.slug}`;
  const enc = encodeURIComponent;
  const share = [
    { label: "X / Twitter", href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(article.title)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${enc(`${article.title} ${url}`)}` },
  ];
  const date = formatDate(article.date);

  return (
    <article>
      <header className="relative min-h-[85vh]">
        <ImageSlot image={article.cover} sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        <Container className="relative flex min-h-[85vh] flex-col justify-end pb-12 pt-32 md:pb-20">
          <Link href={basePath} className="link-arrow mb-auto self-start">
            ← {backLabel}
          </Link>
          <div className="mt-16 flex flex-wrap items-center gap-4">
            {kicker && <p className="label !text-foreground">{kicker}</p>}
            {article.draft && <DraftTag />}
          </div>
          <h1 className="mt-4 font-display text-[clamp(2.75rem,9vw,8rem)] font-extrabold leading-[0.92] tracking-tight">
            {article.title}
          </h1>
          {article.subtitle && <p className="mt-4 text-xl text-foreground/90">{article.subtitle}</p>}
          <p className="label mt-6 !normal-case !tracking-wide">
            {article.category} · {article.readingTime === "Draft" ? "Reading time TBD" : article.readingTime}
            {date ? ` · ${date}` : " · Publication date TBD"}
          </p>
        </Container>
      </header>

      <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        {headings.length > 1 && (
          <nav aria-label="Table of contents" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="label mb-4">CONTENTS</p>
              <ol className="space-y-2 border-l border-border pl-4">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        )}
        <Reveal className={`lg:col-span-7 ${headings.length > 1 ? "lg:col-start-5" : "lg:col-start-3"}`}>
          <p className="mb-10 font-display text-2xl font-semibold leading-snug text-foreground md:text-3xl">
            {article.excerpt}
          </p>
          {article.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}

          <div className="mt-16 border-t border-border pt-8">
            <p className="label mb-4">SHARE THIS STORY</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {share.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-arrow">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
      {afterContent}

      <Container className="border-t border-border py-12">
        <nav aria-label="Previous and next" className="grid gap-6 md:grid-cols-2">
          {prev ? (
            <Link href={`${basePath}/${prev.slug}`} className="group block">
              <p className="label">← PREVIOUS</p>
              <p className="mt-2 font-display text-2xl font-semibold group-hover:text-primary">{prev.title}</p>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`${basePath}/${next.slug}`} className="group block md:text-right">
              <p className="label">NEXT →</p>
              <p className="mt-2 font-display text-2xl font-semibold group-hover:text-primary">{next.title}</p>
            </Link>
          )}
        </nav>
      </Container>

      {fallbackRelated.length > 0 && (
        <section className="border-t border-border py-16 md:py-24">
          <Container>
            <h2 className="label mb-8">RELATED STORIES</h2>
            <ul className="grid gap-8 md:grid-cols-3">
              {fallbackRelated.map((r) => (
                <li key={r.slug}>
                  <Link href={`${basePath}/${r.slug}`} className="group block">
                    <ZoomFrame className="aspect-[4/3]">
                      <ImageSlot image={r.cover} sizes="(min-width: 768px) 33vw, 100vw" />
                    </ZoomFrame>
                    <p className="mt-4 font-display text-xl font-semibold group-hover:text-primary">{r.title}</p>
                    <p className="label mt-1">{r.category}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </article>
  );
}
