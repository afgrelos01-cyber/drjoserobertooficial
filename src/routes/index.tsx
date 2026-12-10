import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gavel, IdCard, Landmark, MapPin, Scale } from "lucide-react";

import portrait from "@/assets/jose-roberto-retrato.webp.asset.json";
import portraitSmall from "@/assets/jose-roberto-retrato-720.webp.asset.json";
import speaking from "@/assets/jose-roberto-microfone.webp.asset.json";
import shareImage from "@/assets/jose-roberto-compartilhamento.jpg.asset.json";
import { ArticleCard, ArticleTopics } from "@/components/site/Articles";
import { InstagramIcon, WhatsAppIcon } from "@/components/site/icons";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import {
  buttonGold,
  buttonOutline,
  container,
  externalLink,
  eyebrow,
} from "@/components/site/styles";
import { articles } from "@/content/articles";
import { site } from "@/content/site";
import { originFromMatches } from "@/lib/seo";
import { cn } from "@/lib/utils";

const title = "Advogado Criminal em Mogi das Cruzes | José Roberto Rodrigues Jr.";
const description =
  "Advocacia criminal em Mogi das Cruzes. José Roberto Rodrigues Jr. (OAB/SP 416.380): defesa criminal, prisão em flagrante e lavagem de dinheiro.";

export const Route = createFileRoute("/")({
  head: ({ matches }) => {
    const origin = originFromMatches(matches);
    const image = origin ? `${origin}${shareImage.url}` : undefined;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(image
          ? [
              { property: "og:image", content: image },
              { property: "og:image:width", content: "1200" },
              { property: "og:image:height", content: "630" },
              { name: "twitter:image", content: image },
            ]
          : []),
      ],
    };
  },
  component: Index,
});

const areas = [
  {
    icon: Scale,
    title: "Defesa Criminal",
    text: "Atuação na defesa dos direitos e garantias fundamentais em procedimentos e processos criminais.",
  },
  {
    icon: Gavel,
    title: "Prisão em Flagrante",
    text: "Atuação jurídica em situações de prisão em flagrante, observando as particularidades de cada caso.",
  },
  {
    icon: Landmark,
    title: "Lavagem de Dinheiro",
    text: "Atuação jurídica em procedimentos e investigações relacionados a crimes financeiros e lavagem de dinheiro.",
  },
];

const steps = [
  { title: "Primeiro contato", text: "O interessado entra em contato pelos canais oficiais." },
  {
    title: "Compreensão da situação",
    text: "As informações iniciais são apresentadas para compreensão da demanda.",
  },
  {
    title: "Análise jurídica",
    text: "O advogado avalia as particularidades e os aspectos jurídicos do caso.",
  },
  {
    title: "Orientação profissional",
    text: "São apresentadas as orientações jurídicas pertinentes à situação analisada.",
  },
];

const section = "py-16 sm:py-20 lg:py-24";

function Index() {
  const latest = articles.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section id="inicio" className="relative isolate overflow-hidden pt-[4.5rem] lg:pt-0">
        <div className="relative overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%]">
          <img
            src={portrait.url}
            srcSet={`${portraitSmall.url} 720w, ${portrait.url} 1200w`}
            sizes="(min-width: 1024px) 56vw, 100vw"
            alt="José Roberto Rodrigues Jr., advogado criminal em Mogi das Cruzes, em seu escritório"
            width={1200}
            height={1200}
            fetchPriority="high"
            className="hero-photo aspect-[5/4] w-full object-cover object-[50%_18%] sm:aspect-[16/9] lg:aspect-auto lg:h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-background via-background/15 to-transparent lg:bg-linear-to-r lg:via-background/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 hidden h-32 bg-linear-to-t from-background to-transparent lg:block"
          />
        </div>

        <div
          className={cn(
            container,
            "relative -mt-14 pb-16 lg:mt-0 lg:flex lg:min-h-[46rem] lg:items-center lg:pb-20 lg:pt-28",
          )}
        >
          <div className="max-w-xl">
            <p className={cn(eyebrow, "hero-rise")}>Advogado · {site.oab}</p>
            <h1
              className="hero-rise mt-5 uppercase text-foreground"
              style={{ animationDelay: "120ms" }}
            >
              <span className="block text-[2.6rem] leading-[1.02] tracking-[0.03em] sm:text-6xl lg:text-[4.25rem]">
                José Roberto
                <br />
                Rodrigues Jr.
              </span>
              <span className="mt-4 block font-sans text-sm font-semibold tracking-[0.42em] text-primary sm:text-base">
                Advocacia Criminal
              </span>
            </h1>
            <span
              aria-hidden="true"
              className="hero-rise mt-7 block h-px w-16 bg-primary"
              style={{ animationDelay: "220ms" }}
            />
            <p
              className="hero-rise mt-7 font-serif text-2xl italic leading-snug text-foreground sm:text-[1.7rem]"
              style={{ animationDelay: "280ms" }}
            >
              “Defesa criminal com estratégia, técnica e responsabilidade.”
            </p>
            <p
              className="hero-rise mt-6 flex gap-3 text-[0.95rem] leading-relaxed text-silver"
              style={{ animationDelay: "360ms" }}
            >
              <MapPin className="mt-1 size-4 shrink-0 text-primary" strokeWidth={1.5} />
              Atuação em Direito Criminal, com atendimento em Mogi das Cruzes e em todo o Brasil.
            </p>
            <div
              className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "440ms" }}
            >
              <Link to="/" hash="atuacao" className={buttonGold}>
                Conheça a atuação
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </Link>
              <Link to="/" hash="contato" className={buttonOutline}>
                Entre em contato
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Atuação */}
      <section id="atuacao" className={cn(section, "border-y border-border bg-surface-deep")}>
        <div className={container}>
          <SectionHeading
            title="Atuação Jurídica"
            subtitle="Conhecimento técnico, análise jurídica e atuação responsável na defesa criminal."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {areas.map((area, index) => (
              <Reveal key={area.title} delay={index * 110} className="h-full">
                <article className="group flex h-full flex-col border border-border bg-card p-7 transition-colors duration-500 hover:border-gold-line sm:p-8">
                  <div className="flex items-start justify-between">
                    <area.icon className="size-9 text-primary" strokeWidth={1.1} />
                    <span className="font-serif text-3xl leading-none text-primary/45">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl uppercase tracking-[0.06em] text-foreground">
                    {area.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-4 block h-px w-10 bg-gold-line transition-all duration-500 group-hover:w-16 group-hover:bg-primary"
                  />
                  <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {area.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className={section}>
        <div className={cn(container, "grid items-center gap-12 lg:grid-cols-2 lg:gap-16")}>
          <Reveal className="grid grid-cols-2 gap-3 sm:gap-5">
            <div className="aspect-[3/4] overflow-hidden border border-gold-line shadow-soft">
              <img
                src={speaking.url}
                alt="José Roberto Rodrigues Jr. falando ao microfone em ambiente profissional"
                width={900}
                height={990}
                loading="lazy"
                className="size-full object-cover object-[45%_20%] transition-transform duration-[1200ms] hover:scale-[1.03]"
              />
            </div>
            <div className="mt-10 aspect-[3/4] overflow-hidden border border-gold-line shadow-soft">
              <img
                src={portraitSmall.url}
                alt="Retrato de José Roberto Rodrigues Jr. em seu escritório de advocacia"
                width={720}
                height={720}
                loading="lazy"
                className="size-full object-cover transition-transform duration-[1200ms] hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className={cn(eyebrow, "flex items-center gap-4")}>
              <span aria-hidden="true" className="h-px w-10 bg-gold-line" />
              Sobre o advogado
            </p>
            <h2 className="mt-5 text-balance text-[2rem] uppercase leading-[1.1] tracking-[0.05em] text-foreground sm:text-[2.6rem]">
              Conheça José Roberto Rodrigues Jr.
            </h2>
            <div className="mt-7 space-y-5 text-[0.98rem] leading-relaxed text-silver">
              <p>
                A advocacia criminal exige conhecimento técnico, responsabilidade e uma análise
                cuidadosa de cada situação.
              </p>
              <p>
                José Roberto Rodrigues Jr., inscrito na Ordem dos Advogados do Brasil — Seccional
                de São Paulo, sob o número 416.380, atua na área criminal, com atendimento em Mogi
                das Cruzes e em todo o território nacional.
              </p>
              <p>
                Seu trabalho é direcionado à defesa dos direitos e garantias individuais, com
                atenção às particularidades de cada demanda jurídica.
              </p>
            </div>
            <p className="mt-9 inline-flex items-center gap-4 border border-gold-line px-6 py-3.5">
              <IdCard className="size-6 text-primary" strokeWidth={1.2} />
              <span className="font-serif text-2xl tracking-[0.06em] text-primary">{site.oab}</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Atendimento */}
      <section className={cn(section, "border-y border-border bg-surface-deep")}>
        <div className={container}>
          <SectionHeading title="Como funciona o atendimento" />
          <ol className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title}>
                <Reveal
                  delay={index * 100}
                  className="flex gap-5 border-t border-gold-line pt-6 lg:block"
                >
                  <span className="font-serif text-5xl leading-none text-primary">{index + 1}</span>
                  <div>
                    <h3 className="text-[1.45rem] leading-tight text-foreground lg:mt-5">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Conteúdo jurídico */}
      <section id="conteudo" className={section}>
        <div className={container}>
          <SectionHeading
            title="Informação Jurídica"
            subtitle="Conteúdo jurídico educativo para ampliar o conhecimento sobre direitos e legislação."
          />
          {latest.length > 0 ? (
            <>
              <div className="mt-12 grid gap-5 md:grid-cols-3">
                {latest.map((article, index) => (
                  <Reveal key={article.slug} delay={index * 110} className="h-full">
                    <ArticleCard article={article} />
                  </Reveal>
                ))}
              </div>
              <div className="mt-10 text-center">
                <Link to="/conteudo-juridico" className={buttonOutline}>
                  Ver todos os artigos
                  <ArrowRight className="size-4" strokeWidth={1.5} />
                </Link>
              </div>
            </>
          ) : (
            <ArticleTopics />
          )}
        </div>
      </section>

      {/* Localização */}
      <section id="localizacao" className={cn(section, "border-y border-border bg-surface-deep")}>
        <div className={cn(container, "grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16")}>
          <Reveal>
            <p className={cn(eyebrow, "flex items-center gap-4")}>
              <span aria-hidden="true" className="h-px w-10 bg-gold-line" />
              Mogi das Cruzes — SP
            </p>
            <h2 className="mt-5 text-balance text-[2rem] uppercase leading-[1.1] tracking-[0.05em] text-foreground sm:text-[2.6rem]">
              Nossa localização
            </h2>
            <address className="mt-7 flex gap-4 text-base not-italic leading-relaxed text-silver">
              <MapPin className="mt-1 size-5 shrink-0 text-primary" strokeWidth={1.4} />
              <span>
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </address>
            <a href={site.mapsUrl} {...externalLink} className={cn(buttonOutline, "mt-9 w-full sm:w-auto")}>
              Ver localização
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </a>
          </Reveal>
          <Reveal delay={120} className="aspect-[4/3] overflow-hidden border border-gold-line shadow-soft lg:aspect-[16/10]">
            <iframe
              title="Mapa do escritório de José Roberto Rodrigues Jr. em Mogi das Cruzes"
              src={site.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="size-full border-0"
            />
          </Reveal>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className={section}>
        <div className={container}>
          <SectionHeading
            title="Entre em contato"
            subtitle="Para informações sobre atendimento jurídico, utilize um dos canais oficiais de comunicação."
          />
          <Reveal className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
            <a
              href={site.whatsappUrl}
              {...externalLink}
              className="flex items-center gap-5 rounded-sm bg-primary px-6 py-5 text-primary-foreground transition-colors duration-300 hover:bg-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <WhatsAppIcon className="size-8 shrink-0" />
              <span className="min-w-0">
                <span className="block text-[0.7rem] font-bold uppercase tracking-[0.2em]">
                  Falar pelo WhatsApp
                </span>
                <span className="mt-1 block text-lg font-semibold">{site.phoneDisplay}</span>
              </span>
            </a>
            <a
              href={site.instagramUrl}
              {...externalLink}
              className="flex items-center gap-5 rounded-sm border border-gold-line px-6 py-5 text-foreground transition-colors duration-300 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <InstagramIcon className="size-8 shrink-0 text-primary" />
              <span className="min-w-0">
                <span className="block text-[0.7rem] font-bold uppercase tracking-[0.2em]">
                  Acessar Instagram
                </span>
                <span className="mt-1 block truncate text-lg font-semibold">
                  {site.instagramHandle}
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
