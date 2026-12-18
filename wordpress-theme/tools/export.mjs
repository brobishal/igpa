// Copies content, images, icons and fonts from the Next.js site into the theme.
// Run from wordpress-theme/: npm run export
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const client = path.resolve(root, "../client");
const theme = path.join(root, "igpa");
const load = (file) => import(pathToFileURL(path.join(client, file)).href);
const out = (file, text) => {
  mkdirSync(path.dirname(path.join(theme, file)), { recursive: true });
  writeFileSync(path.join(theme, file), text);
};

// Content
const data = await load("content/data.ts");
const site = await load("content/site.ts");
out(
  "data/content.json",
  JSON.stringify(
    {
      areas: data.AREAS, projects: data.PROJECTS, people: data.PEOPLE, publications: data.PUBS,
      site: site.SITE, nav: site.NAV, partners: site.PARTNERS, gallery: site.GALLERY, episodes: site.EPISODES, videos: site.VIDEOS, events: site.EVENTS,
    },
    null,
    1,
  ),
);

// Images
// The hero is a resized WebP kept in the theme (assets/images/hero), so it is not copied.
for (const dir of ["brand", "work", "maps", "projects", "partners", "people"]) cpSync(path.join(client, "public", dir), path.join(theme, "assets/images", dir), { recursive: true });

// Icons: the same Lucide shapes the React components draw.
const require = createRequire(path.join(client, "package.json"));
const lucide = path.dirname(require.resolve("lucide-react/package.json"));
const names = ["arrow-right", "arrow-up-right", "chevron-down", "chevron-up", "chevron-right", "menu", "search", "x", "mail", "map-pin", "phone", "play", "calendar-days", "cpu", "earth", "graduation-cap", "landmark", "sprout", "trending-up", "rss", "mic", "copy", "check", "download", "messages-square", "compass", "handshake", "scale", "users", "eye", "target", "folder-open", "book-open"];
const icons = {};
for (const name of names) {
  const { __iconData } = await import(pathToFileURL(path.join(lucide, "dist/esm/icons", `${name}.mjs`)).href);
  icons[name] = __iconData.node
    .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).filter(([k]) => k !== "key").map(([k, v]) => `${k}="${v}"`).join(" ")}/>`)
    .join("");
}
out("data/icons.json", JSON.stringify(icons));

// Fonts: the files Next.js already downloaded (needs `next dev` or `next build` to have run once).
const chunks = ["dev/static/chunks", "static/chunks"].map((d) => path.join(client, ".next", d)).find(existsSync);
if (!chunks) throw new Error("Run the Next.js site once first so its fonts exist.");
let css = "";
for (const file of readdirSync(chunks).filter((f) => /_font_google_.*\.css$/.test(f))) {
  const faces = readFileSync(path.join(chunks, file), "utf8").match(/@font-face\s*{[^}]*}/g) ?? [];
  for (let face of faces) {
    face = face.replace(/url\(["']?([^"')]+)["']?\)/g, (_, url) => {
      const name = path.basename(url.split("?")[0]);
      const from = path.resolve(chunks, "../media", name);
      if (!existsSync(from)) return `url(${url})`;
      mkdirSync(path.join(theme, "assets/fonts"), { recursive: true });
      copyFileSync(from, path.join(theme, "assets/fonts", name));
      return `url("../fonts/${name}")`;
    });
    css += face + "\n";
  }
}
const family = (name) => css.match(new RegExp(`font-family:\\s*["']?(${name}[^"';]*)["']?;`))?.[1] ?? name;
css += `:root{--font-noto-sans:"${family("Noto Sans(?! Devanagari)")}";--font-noto-serif:"${family("Noto Serif(?! Devanagari)")}";--font-noto-sans-ne:"${family("Noto Sans Devanagari")}";--font-noto-serif-ne:"${family("Noto Serif Devanagari")}"}\n`;
// Keep the theme's Noto fonts (the brief names them) if the Next.js build uses other faces.
if (css.includes("Noto Serif;") || css.includes("'Noto Serif'")) out("assets/css/fonts.css", css);
console.log("Exported content, images, icons and fonts.");
