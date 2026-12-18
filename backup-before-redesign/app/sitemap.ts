import type { MetadataRoute } from "next";
import { EVENTS, SITE } from "@/content/site";
import { AREAS, PEOPLE, projectHref, PROJECTS, publicationHref, PUBS } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/our-work", "/our-work/projects", "/our-work/where-we-work", "/publications", "/commentary", "/listen", "/podcast", "/videos",
    "/events", "/people", "/about", "/about/how-we-work", "/about/governance", "/about/partners", "/about/opportunities",
    "/contact", "/media", "/subscribe", "/privacy", "/accessibility", "/ne",
    ...AREAS.map((a) => `/focus/${a.slug}`),
    ...PROJECTS.map(projectHref),
    ...PUBS.map(publicationHref),
    ...PEOPLE.map((p) => `/people/${p.slug}`),
    ...EVENTS.map((e) => `/events/${e.slug}`),
  ];
  return paths.map((path) => ({ url: SITE.url + path }));
}
