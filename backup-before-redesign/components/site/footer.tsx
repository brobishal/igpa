import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/content/site";
import { Ridge } from "./ridge";

const COLUMNS = [
  ["Our work", [["Focus areas", "/our-work"], ["Projects", "/our-work/projects"], ["Publications", "/publications"], ["Listen and watch", "/listen"], ["Events", "/events"]]],
  ["Institute", [["About", "/about"], ["People", "/people"], ["Governance", "/about/governance"], ["Partners", "/about/partners"], ["Opportunities", "/about/opportunities"], ["For media", "/media"], ["Contact", "/contact"]]],
  ["Follow", [["Newsletter", "/subscribe"], ["WhatsApp Channel", "/subscribe"], ["Social media", "/subscribe"], ["Podcast", "/podcast"], ["RSS", "/feed.xml"]]],
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-deep text-blush">
      <Ridge className="h-10 rotate-180 text-white md:h-16" />
      <Image src="/brand/emblem-white.png" alt="" width={433} height={515} className="pointer-events-none absolute -right-16 -bottom-24 w-96 opacity-[0.06]" />
      <div className="wrap relative pt-14 pb-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="max-w-md">
            <p className="font-serif text-2xl leading-snug font-semibold text-white">{SITE.name}</p>
            <p className="mt-4 text-sm leading-relaxed">{SITE.registration}</p>
            <ul className="mt-5 grid gap-3 text-sm">
              <li className="flex gap-3"><MapPin className="size-4 shrink-0 text-ochre" aria-hidden="true" />{SITE.address}</li>
              <li className="flex gap-3"><Mail className="size-4 shrink-0 text-ochre" aria-hidden="true" /><a href={`mailto:${SITE.email}`} className="text-white hover:underline">{SITE.email}</a></li>
              <li className="flex gap-3"><Phone className="size-4 shrink-0 text-ochre" aria-hidden="true" /><a href={SITE.phoneHref} className="hover:underline">{SITE.phone}</a></li>
            </ul>
          </div>
          {COLUMNS.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-4 font-sans text-xs font-semibold tracking-[0.14em] text-ochre uppercase">{title}</h2>
              <ul className="grid gap-2.5 text-sm">
                {links.map(([label, href]) => (
                  <li key={label}>
                    {href === "/feed.xml" ? <a href={href} className="hover:text-white hover:underline">{label}</a> : <Link href={href} className="hover:text-white hover:underline">{label}</Link>}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-5 text-xs">
          <span>© 2027 {SITE.name}. Text shared under CC BY 4.0 unless marked otherwise.</span>
          <span className="flex flex-wrap gap-4">
            {SITE.profilePdf ? <a href={SITE.profilePdf}>Download our profile (PDF)</a> : <Link href="/contact" className="hover:underline">Request our profile</Link>}
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/accessibility" className="hover:underline">Accessibility</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
