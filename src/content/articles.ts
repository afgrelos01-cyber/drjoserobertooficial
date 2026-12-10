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

export const articleTopics = [
  "Direito Penal",
  "Direitos fundamentais",
  "Prisão em flagrante",
  "Investigação criminal",
  "Lavagem de dinheiro",
  "Procedimentos criminais",
  "Atualizações legislativas",
] as const;

const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatArticleDate(iso: string) {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`));
}
