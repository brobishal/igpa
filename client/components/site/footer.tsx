import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/content/site";
import { isShown } from "@/lib/content";

const COLUMNS = [
  ["Our work", [["Focus areas", "/our-work"], ["Projects", "/our-work/projects"], ["Publications", "/publications"], ["Listen and watch", "/listen"], ["Events", "/events"]]],
  ["Institute", [["About", "/about"], ["Team", "/team"], ["Governance", "/about/governance"], ["Partners", "/about/partners"], ["Opportunities", "/about/opportunities"], ["For media", "/media"], ["Contact", "/contact"]]],
  ["Follow", [["Newsletter", "/subscribe"], ["Podcast", "/podcast"], ["RSS", "/feed.xml"]]],
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-4 border-maroon bg-night text-blush">
      {/* Bleeds off the right and bottom edges of the footer. */}
      <Image src="/brand/emblem-white.png" alt="" width={433} height={515} className="pointer-events-none absolute -right-16 -bottom-24 w-96 opacity-[10%]" />
      <div className="wrap relative pt-14 pb-8">
        <div className="relative">
        <div className="relative grid gap-12 lg:grid-cols-[1.4fr_2fr] lg:gap-20">
          <div className="max-w-md">
            <Image src="/brand/logo-full.png" alt={SITE.name} width={1600} height={780} className="h-auto w-72 max-w-full brightness-0 invert" />
            <p className="mt-5 text-sm leading-relaxed text-blush/80">{SITE.registration}</p>
            <ul className="mt-6 grid gap-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-blush" aria-hidden="true" />
                <span>{SITE.address}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-blush" aria-hidden="true" />
                <span><a href={`mailto:${SITE.email}`} className="title-line text-white">{SITE.email}</a></span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-blush" aria-hidden="true" />
                <span><a href={SITE.phoneHref} className="title-line hover:text-white">{SITE.phone}</a></span>
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {COLUMNS.map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <h2 className="mb-4 border-b border-white/15 pb-3 font-sans text-xs font-semibold tracking-[0.14em] text-ochre uppercase">{title}</h2>
                <ul className="grid gap-3 text-sm">
                  {links.filter(([, href]) => isShown(href)).map(([label, href]) => (
                    <li key={label}>
                      {href === "/feed.xml" ? <a href={href} className="title-line hover:text-white">{label}</a> : <Link href={href} className="title-line hover:text-white">{label}</Link>}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-5 text-xs">
          <span>© {new Date().getFullYear()} {SITE.name}. Text shared under CC BY 4.0 unless marked otherwise.</span>
          <span className="flex flex-wrap gap-4">
            {SITE.profilePdf ? <a href={SITE.profilePdf}>Download our profile (PDF)</a> : <Link href="/contact" className="title-line">Request our profile</Link>}
            <Link href="/photo-credits" className="title-line">Photo credits</Link>
            <Link href="/privacy" className="title-line">Privacy</Link>
            <Link href="/accessibility" className="title-line">Accessibility</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
