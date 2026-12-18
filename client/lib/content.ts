import { AREAS, PEOPLE, PROJECTS, PUBS, type Project, type Publication } from "@/content/data";
import { EPISODES, VIDEOS } from "@/content/site";

export { AREAS, PEOPLE, PROJECTS, PUBS };

export const getArea = (slug: string) => AREAS.find((a) => a.slug === slug);
export const getPerson = (slug: string) => PEOPLE.find((p) => p.slug === slug);
export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const getPublication = (slug: string) => PUBS.find((p) => p.slug === slug);

export const inArea = (item: Project | Publication, slug: string) =>
  item.area === slug || (item.also ?? []).includes(slug);

export const isCommentary = (p: Publication) => p.type === "Commentary";
export const publicationHref = (p: Publication) =>
  `/${isCommentary(p) ? "commentary" : "publications"}/${p.slug}`;
export const projectHref = (p: Project) => `/our-work/projects/${p.slug}`;
export const projectsByDate = () => [...PROJECTS].sort((a, b) => b.sort - a.sort);
export const langOf = (text: string) => (/[ऀ-ॿ]/.test(text) ? "ne" : undefined);
export const shortArea = (slug: string) => getArea(slug)?.name.split(",")[0] ?? "";

/** Sections with nothing in them yet. Menus and the sitemap leave them out. */
const EMPTY = new Set(
  [
    !EPISODES.length && !VIDEOS.length && "/listen",
    !EPISODES.length && "/podcast",
    !VIDEOS.length && "/videos",
    !PUBS.some(isCommentary) && "/commentary",
    !PUBS.some((p) => !isCommentary(p)) && "/publications?type=Working+paper",
  ].filter(Boolean),
);
export const isShown = (href: string) => !EMPTY.has(href);
