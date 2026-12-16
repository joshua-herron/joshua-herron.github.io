import { defineConfig } from "astro/config";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const approvals = JSON.parse(readFileSync(join(here, "src/data/approvals.json"), "utf8"));

// SITE_URL is set only for a production build (for example by the GitHub Pages workflow).
// Without it the build is a local review build: noindex, no canonical URLs, no sitemap.
const site = process.env.SITE_URL ? process.env.SITE_URL.replace(/\/$/, "") : undefined;
const base = process.env.BASE_PATH || "/";

// Local review only: render held items and use a separate public folder that holds the candidates.
const previewAll = process.env.PORTFOLIO_APPROVAL_PREVIEW === "all";
if (previewAll && site) throw new Error("Approval preview cannot be combined with a production SITE_URL.");
const publicDir = resolve(here, process.env.PORTFOLIO_PUBLIC_DIR || "public");
const outDir = resolve(here, process.env.PORTFOLIO_OUT_DIR || "dist");

const approved = {};
for (const [key, item] of Object.entries(approvals.items)) {
  approved[key] = previewAll || item.approved === true;
  for (const file of item.files) {
    const present = existsSync(join(publicDir, "media", file));
    if (approved[key] && !present) throw new Error(`Approved media is missing from public/media: ${file}`);
    if (!approved[key] && present) throw new Error(`Unapproved media must not be in public/media: ${file}`);
  }
}
const githubUser = process.env.PORTFOLIO_GITHUB_PREVIEW || approvals.github.user || null;
if (process.env.PORTFOLIO_GITHUB_PREVIEW && site) throw new Error("GitHub preview cannot be combined with a production SITE_URL.");

export default defineConfig({
  site,
  base,
  output: "static",
  trailingSlash: "always",
  publicDir,
  outDir,
  server: { host: "127.0.0.1", port: 4321 },
  build: { format: "directory" },
  devToolbar: { enabled: false },
  vite: {
    build: { sourcemap: false },
    define: {
      __APPROVED__: JSON.stringify(approved),
      __GITHUB_USER__: JSON.stringify(githubUser),
      __PRODUCTION__: JSON.stringify(Boolean(site)),
    },
  },
});
