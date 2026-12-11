import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowRight, Check, Mail } from "lucide-react";

import { AreaCard, AreaIcon, AttendanceSteps } from "@/components/site/Areas";
import { WhatsAppIcon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { buttonGold, buttonOutline, container, externalLink, eyebrow } from "@/components/site/styles";
import { areaRedirects, areas, getArea } from "@/content/areas";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/areas-de-atuacao/$slug")({
  loader: ({ params }) => {
    const moved = areaRedirects[params.slug];
    if (moved) {
      throw redirect({ to: "/areas-de-atuacao/$slug", params: { slug: moved }, statusCode: 301 });
    }
    const area = getArea(params.slug);
    if (!area) throw notFound();
    return { area };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: `Área de atuação | ${site.name}` }, { name: "robots", content: "noindex" }],
      };
    }
    const { area } = loaderData;
    return {
      meta: [
        { title: area.seoTitle },
        { name: "description", content: area.seoDescription },
        { property: "og:title", content: area.seoTitle },
        { property: "og:description", content: area.seoDescription },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: AreaPage,
  notFoundComponent: AreaNotFound,
  errorComponent: AreaError,
});

function AreaNotFound() {
  return (
    <section className="flex min-h-[70vh] items-center pt-28">
      <div className={cn(container, "text-center")}>
        <h1 className="text-3xl uppercase tracking-[0.08em] text-foreground">
          Área não encontrada
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          O endereço acessado não corresponde a uma área de atuação.
        </p>
        <Link to="/" hash="atuacao" className={cn(buttonGold, "mt-8")}>
          Ver áreas de atuação
        </Link>
      </div>
    </section>
  );
}

function AreaError() {
  return (
    <section className="flex min-h-[70vh] items-center pt-28">
      <div className={cn(container, "text-center")}>
        <h1 className="text-3xl uppercase tracking-[0.08em] text-foreground">
          Não foi possível carregar a página
        </h1>
        <Link to="/" className={cn(buttonGold, "mt-8")}>
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}

const blockTitle = "text-[1.7rem] uppercase leading-tight tracking-[0.06em] text-foreground sm:text-3xl";

function AreaPage() {
  const { area } = Route.useLoaderData();
  const others = areas.filter((item) => item.slug !== area.slug);
  // Three cards below the text: the areas that follow this one in the list, wrapping around.
  const index = areas.findIndex((item) => item.slug === area.slug);
  const next = [1, 2, 3].map((step) => areas[(index + step) % areas.length]!);

  return (
    <>
      <section className="border-b border-border bg-surface-deep pb-14 pt-32 sm:pb-16 sm:pt-40">
        <div className={container}>
          <nav aria-label="Você está em" className="hero-rise text-xs text-muted-foreground">
            <Link to="/" className="transition-colors hover:text-primary">
              Início
            </Link>
            <span aria-hidden="true" className="mx-2 text-primary">
              /
            </span>
            <Link to="/" hash="atuacao" className="transition-colors hover:text-primary">
              Áreas de Atuação
            </Link>
            <span aria-hidden="true" className="mx-2 text-primary">
              /
            </span>
            <span className="text-silver">{area.title}</span>
          </nav>
          <div className="mt-8 flex items-start gap-5 sm:gap-7">
            <AreaIcon
              slug={area.slug}
              className="hero-rise mt-1 hidden size-14 shrink-0 text-primary sm:block"
            />
            <div className="max-w-3xl">
              <p className={cn(eyebrow, "hero-rise")}>Área de atuação</p>
              <h1
                className="hero-rise mt-4 text-[2.4rem] uppercase leading-[1.05] tracking-[0.04em] text-foreground sm:text-6xl"
                style={{ animationDelay: "100ms" }}
              >
                {area.title}
              </h1>
              <span
                aria-hidden="true"
                className="hero-rise mt-6 block h-px w-16 bg-primary"
                style={{ animationDelay: "180ms" }}
              />
              <p
                className="hero-rise mt-6 font-serif text-xl leading-snug text-silver sm:text-2xl"
                style={{ animationDelay: "240ms" }}
              >
                {area.summary}
              </p>
              <a
                href={site.whatsappUrl}
                {...externalLink}
                className={cn(buttonGold, "hero-rise mt-9 w-full sm:w-auto")}
                style={{ animationDelay: "320ms" }}
              >
                <WhatsAppIcon className="size-4" />
                Falar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className={cn(container, "grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16")}>
          <div className="space-y-14">
            <Reveal>
              <h2 className={blockTitle}>Apresentação</h2>
              <div className="mt-5 space-y-4 text-[0.98rem] leading-relaxed text-silver">
                {area.presentation.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <h2 className={blockTitle}>Sobre o {area.title}</h2>
              <div className="mt-5 space-y-4 text-[0.98rem] leading-relaxed text-silver">
                {area.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <h2 className={blockTitle}>Quando a orientação jurídica pode ser pertinente</h2>
              <ul className="mt-6 border-t border-border">
                {area.situations.map((situation) => (
                  <li
                    key={situation}
                    className="flex gap-4 border-b border-border py-4 text-[0.98rem] leading-relaxed text-silver"
                  >
                    <Check className="mt-1 size-4 shrink-0 text-primary" strokeWidth={1.6} />
                    {situation}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                As informações desta página têm caráter educativo e não substituem a análise
                individual de um advogado.
              </p>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={120} className="border border-gold-line bg-card p-7">
              <p className={eyebrow}>Contato</p>
              <p className="mt-4 font-serif text-2xl leading-snug text-foreground">{site.name}</p>
              <p className="mt-1 text-sm text-silver">{site.practice}</p>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                Para informações sobre atendimento jurídico, utilize o canal oficial de comunicação.
              </p>
              <a href={site.whatsappUrl} {...externalLink} className={cn(buttonGold, "mt-6 w-full")}>
                <WhatsAppIcon className="size-4" />
                {site.phoneDisplay}
              </a>
              <a
                href={site.emailUrl}
                className="mt-4 flex items-center gap-3 break-all text-sm text-silver transition-colors hover:text-primary"
              >
                <Mail className="size-4 shrink-0 text-primary" strokeWidth={1.5} />
                {site.email}
              </a>
              <nav aria-label="Outras áreas de atuação" className="mt-8 border-t border-border pt-6">
                <p className={eyebrow}>Outras áreas</p>
                <ul className="mt-3">
                  {others.map((item) => (
                    <li key={item.slug}>
                      <Link
                        to="/areas-de-atuacao/$slug"
                        params={{ slug: item.slug }}
                        className="group flex items-center justify-between gap-4 border-b border-border py-3.5 font-serif text-xl text-foreground transition-colors hover:text-primary"
                      >
                        {item.title}
                        <ArrowRight
                          className="size-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                          strokeWidth={1.5}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-surface-deep py-16 sm:py-20">
        <div className={container}>
          <SectionHeading title="Como funciona o atendimento" />
          <AttendanceSteps />
          <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={site.whatsappUrl} {...externalLink} className={buttonGold}>
              <WhatsAppIcon className="size-4" />
              Falar pelo WhatsApp
            </a>
            <Link to="/" hash="contato" className={buttonOutline}>
              Outros canais de contato
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className={container}>
          <SectionHeading title="Outras áreas de atuação" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {next.map((item, position) => (
              <Reveal key={item.slug} delay={position * 110} className="h-full">
                <AreaCard area={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
