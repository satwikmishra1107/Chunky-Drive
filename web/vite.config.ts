import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const SITE = "https://chunkydrive.satwikdevs.in";

// Public pages that search engines should list with their own title and description.
// New public pages also need a line in public/sitemap.xml.
const PUBLIC_PAGES = [
  {
    path: "about",
    title: "How it works · Chunky Drive",
    description:
      "How Chunky Drive offers unlimited cloud storage: files are split into 8 MB chunks, verified with SHA-256, and rebuilt in your browser.",
  },
  {
    path: "privacy",
    title: "Privacy policy · Chunky Drive",
    description: "What Chunky Drive stores about you, why, who else handles it, and how to delete your data.",
  },
];

// Builds about.html and privacy.html as copies of index.html with their own title and
// description, so they're right before any JavaScript runs. Cloudflare serves them at /about and /privacy.
function publicPages(): Plugin {
  return {
    name: "public-pages",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset") throw new Error("index.html is missing from the build");
      const html = String(index.source);
      const titleTag = /<title>.*?<\/title>/;
      const descriptionTag = /<meta name="description"[^>]*>/;
      if (!titleTag.test(html) || !descriptionTag.test(html)) throw new Error("index.html needs a title and description");
      for (const page of PUBLIC_PAGES) {
        this.emitFile({
          type: "asset",
          fileName: `${page.path}.html`,
          source: html
            .replace(titleTag, `<title>${page.title}</title>`)
            .replace(
              descriptionTag,
              `<meta name="description" content="${page.description}" />\n    <link rel="canonical" href="${SITE}/${page.path}" />`,
            ),
        });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), publicPages()],
  server: {
    // During development, API calls go to the Worker running via `npm run dev` in ../worker.
    proxy: { "/api": "http://localhost:8787" },
  },
});
