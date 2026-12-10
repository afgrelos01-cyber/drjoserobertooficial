import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  title,
  subtitle,
  as: Tag = "h2",
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        <span aria-hidden="true" className="h-px w-8 shrink-0 bg-gold-line sm:w-14" />
        <Tag className="text-[1.75rem] uppercase leading-tight tracking-[0.08em] text-foreground sm:text-4xl">
          {title}
        </Tag>
        <span aria-hidden="true" className="h-px w-8 shrink-0 bg-gold-line sm:w-14" />
      </div>
      {subtitle ? (
        <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
