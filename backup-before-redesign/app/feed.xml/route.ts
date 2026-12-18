import { SITE } from "@/content/site";
import { publicationHref, PUBS } from "@/lib/content";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = PUBS.map(
    (p) => `<item><title>${esc(p.title)}</title><link>${SITE.url}${publicationHref(p)}</link><guid>${SITE.url}${publicationHref(p)}</guid><pubDate>${new Date(`${p.date} UTC`).toUTCString()}</pubDate><description>${esc(p.summary ?? p.type)}</description></item>`,
  ).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(SITE.name)}</title><link>${SITE.url}</link><description>${esc(SITE.description)}</description>${items}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
