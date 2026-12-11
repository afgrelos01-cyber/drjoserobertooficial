import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Gavel,
  Handshake,
  Scale,
  ScrollText,
  ShoppingBag,
  Users,
  type LucideIcon,
} from "lucide-react";
import { attendanceSteps, type Area } from "@/content/areas";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const areaIcons: Record<string, LucideIcon> = {
  "direito-criminal": Gavel,
  "direito-civil": Scale,
  "direito-de-familia": Users,
  "direito-do-trabalho": Briefcase,
  "direito-imobiliario": Building2,
  "direito-das-sucessoes": ScrollText,
  "direito-empresarial-e-contratual": Handshake,
  "direito-do-consumidor": ShoppingBag,
};

export function AreaIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = areaIcons[slug] ?? Scale;
  return <Icon className={className} strokeWidth={1.1} aria-hidden="true" />;
}

export function AreaCard({ area, number }: { area: Area; number?: number }) {
  return (
    <article className="group relative flex h-full flex-col border border-border bg-card p-7 transition-[border-color,translate] duration-500 hover:-translate-y-1 hover:border-gold-line motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="flex items-start justify-between">
        <AreaIcon slug={area.slug} className="size-9 text-primary" />
        {number ? (
          <span className="font-serif text-3xl leading-none text-primary/45">
            {String(number).padStart(2, "0")}
          </span>
        ) : null}
      </div>
      <h3
        className={cn(
          "mt-8 text-2xl uppercase leading-tight tracking-[0.06em] text-foreground",
          number && "xl:min-h-[3.75rem]",
        )}
      >
        {area.title}
      </h3>
      <span
        aria-hidden="true"
        className="mt-4 block h-px w-10 bg-gold-line transition-all duration-500 group-hover:w-16 group-hover:bg-primary motion-reduce:transition-none"
      />
      <p className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
        {area.summary}
      </p>
      <Link
        to="/areas-de-atuacao/$slug"
        params={{ slug: area.slug }}
        className="mt-7 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-primary transition-colors after:absolute after:inset-0 hover:text-gold-bright focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        Saiba mais
        <span className="sr-only"> sobre {area.title}</span>
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          strokeWidth={1.5}
        />
      </Link>
    </article>
  );
}

export function AttendanceSteps() {
  return (
    <ol className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {attendanceSteps.map((step, index) => (
        <li key={step.title}>
          <Reveal delay={index * 100} className="flex gap-5 border-t border-gold-line pt-6 lg:block">
            <span className="font-serif text-5xl leading-none text-primary">{index + 1}</span>
            <div>
              <h3 className="text-[1.45rem] leading-tight text-foreground lg:mt-5">{step.title}</h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
