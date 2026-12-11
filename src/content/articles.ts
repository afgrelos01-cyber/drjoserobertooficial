import { areas } from "./areas";

// Published articles. Only add texts approved by the lawyer; an empty list hides the cards.
export type Article = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. "2026-12-12" */
  publishedAt: string;
  topic: string;
  cover: { url: string; alt: string };
  body: string[];
};

export const articles: Article[] = [];

/** Subjects the content section covers: one per practice area. */
export const articleTopics = areas.map((area) => area.title);

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatArticleDate(iso: string) {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`));
}
