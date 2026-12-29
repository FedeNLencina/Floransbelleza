import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import {
  BUSINESS_JSON_LD,
  SEO_PAGES,
  SITE_URL,
  pageUrl,
  type SeoPage,
} from "./src/utils/seo";

const SEO_BLOCK = /<!-- seo:start -->[\s\S]*<!-- seo:end -->/;

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function renderSeo({ path, title, description }: SeoPage) {
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const url = pageUrl(path);
  const image = `${SITE_URL}/og-image.jpg`;
  return `<!-- seo:start -->
    <title>${safeTitle}</title>
    <meta name="description" content="${safeDescription}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Floran's Belleza" />
    <meta property="og:locale" content="es_AR" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDescription}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Trabajos de uñas y pestañas de Floran's Belleza" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(BUSINESS_JSON_LD)}</script>
    <!-- seo:end -->`;
}

// WhatsApp e Instagram no ejecutan JavaScript: cada página necesita su propio
// HTML con las etiquetas ya escritas.
function seoPlugin(): Plugin {
  return {
    name: "floransbelleza-seo",
    transformIndexHtml: (html) => {
      if (!SEO_BLOCK.test(html)) {
        throw new Error("Falta el bloque seo:start / seo:end en index.html");
      }
      return html.replace(SEO_BLOCK, () => renderSeo(SEO_PAGES[0]));
    },
    writeBundle({ dir }) {
      const outDir = dir ?? "dist";
      const home = readFileSync(join(outDir, "index.html"), "utf8");
      for (const page of SEO_PAGES.filter(({ path }) => path !== "/")) {
        writeFileSync(
          join(outDir, `${page.path.slice(1)}.html`),
          home.replace(SEO_BLOCK, () => renderSeo(page))
        );
      }

      const urls = SEO_PAGES.map(
        ({ path }) => `  <url><loc>${pageUrl(path)}</loc></url>`
      ).join("\n");
      writeFileSync(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      );
      writeFileSync(
        join(outDir, "robots.txt"),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
      );
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), seoPlugin()],
  resolve: {
    // Vite 8/6+ supports tsconfig paths resolution natively
    tsconfigPaths: true,
  },
});
