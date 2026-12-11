import { createFileRoute } from "@tanstack/react-router";
import { areas } from "@/content/areas";
import { articles } from "@/content/articles";
import { site } from "@/content/site";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        // Always the public address: preview hosts must never appear in the sitemap.
        const origin = site.url;
        const paths = [
          "/",
          ...areas.map((area) => `/areas-de-atuacao/${area.slug}`),
          "/conteudo-juridico",
          "/politica-de-privacidade",
          ...articles.map((article) => `/conteudo-juridico/${article.slug}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
