import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";
import { articleTopics, formatArticleDate, type Article } from "@/content/articles";
import { Reveal } from "./Reveal";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-colors duration-500 hover:border-gold-line">
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={article.cover.url}
          alt={article.cover.alt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <CalendarDays className="size-3.5 text-primary" strokeWidth={1.5} />
          <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
        </p>
        <h3 className="mt-3 text-2xl leading-snug text-foreground">{article.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {article.description}
        </p>
        <Link
          to="/conteudo-juridico/$slug"
          params={{ slug: article.slug }}
          className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-primary transition-colors hover:text-gold-bright"
        >
          Ler artigo
          <ArrowRight className="size-4" strokeWidth={1.5} />
        </Link>
      </div>
    </article>
  );
}

/** Shown while no article is published: the subjects the area covers, with no empty cards. */
export function ArticleTopics() {
  return (
    <Reveal className="mx-auto mt-12 max-w-4xl">
      <p className="text-center text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-primary">
        Temas desta área
      </p>
      <ul className="mt-8 grid border-t border-border sm:grid-cols-2 sm:gap-x-12">
        {articleTopics.map((topic, index) => (
          <li
            key={topic}
            className="flex items-baseline gap-5 border-b border-border py-4 font-serif text-xl text-foreground"
          >
            <span className="w-6 text-sm text-primary">{String(index + 1).padStart(2, "0")}</span>
            {topic}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
