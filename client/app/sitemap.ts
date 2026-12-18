import type { MetadataRoute } from "next";
import { EVENTS, SITE } from "@/content/site";
import { AREAS, isShown, PEOPLE, projectHref, PROJECTS, publicationHref, PUBS } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/our-work", "/our-work/projects", "/our-work/where-we-work", "/publications", "/commentary", "/listen", "/podcast", "/videos",
    "/events", "/team/board-of-directors", "/team/advisers-and-associates", "/about", "/about/how-we-work", "/about/governance", "/about/partners", "/about/opportunities",
    "/contact", "/media", "/subscribe", "/privacy", "/accessibility", "/ne",
    ...AREAS.map((a) => `/focus/${a.slug}`),
    ...PROJECTS.map(projectHref),
    ...PUBS.map(publicationHref),
    ...PEOPLE.map((p) => `/team/${p.slug}`),
    ...EVENTS.map((e) => `/events/${e.slug}`),
  ];
  return paths.filter(isShown).map((path) => ({ url: SITE.url + path }));
}
