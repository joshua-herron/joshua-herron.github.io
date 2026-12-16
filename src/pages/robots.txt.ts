import type { APIRoute } from "astro";
import { production, u } from "../data/portfolio";

// Production builds allow indexing and point to the sitemap. Local review builds block crawlers.
export const GET: APIRoute = ({ site }) => {
  const body = production && site
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL(u("/sitemap.xml"), site).href}\n`
    : "User-agent: *\nDisallow: /\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
