import type { ReactNode } from "react";
import { Reveal } from "./Motion";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-5 md:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className="mb-12 md:mb-20">
      <p className="label mb-5">{label}</p>
      <h2 className="font-display text-[clamp(2.5rem,8vw,7rem)] font-extrabold leading-[0.95] tracking-tight">
        {title}
      </h2>
      {children && <p className="mt-6 max-w-xl text-lg text-muted-foreground">{children}</p>}
    </Reveal>
  );
}

export function DraftTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block border border-primary/60 px-2 py-0.5 text-[0.625rem] font-medium tracking-[0.16em] text-primary ${className}`}
    >
      DRAFT · PLACEHOLDER
    </span>
  );
}

/** Top-of-page header for dedicated routes (clears the fixed navbar). */
export function PageHeader({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <Container className="pb-12 pt-36 md:pb-20 md:pt-48">
      <p className="label mb-5">{label}</p>
      <h1 className="font-display text-[clamp(3rem,11vw,9rem)] font-extrabold leading-[0.92] tracking-tight">
        {title}
      </h1>
      {children && <p className="mt-8 max-w-2xl text-lg text-muted-foreground">{children}</p>}
    </Container>
  );
}
