import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";
import { SITE } from "@/content/site";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("block text-xs font-semibold tracking-[0.12em] text-maroon uppercase", className)}>{children}</span>;
}

export function Band({
  children, tone = "white", className, id,
}: { children: React.ReactNode; tone?: "white" | "paper"; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("py-14 md:py-20", tone === "paper" && "bg-paper", className)}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow, title, text, href, linkText,
}: { eyebrow?: string; title: string; text?: string; href?: string; linkText?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-t-2 border-maroon pt-5">
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
        <h2 className="text-[1.75rem] leading-tight font-bold md:text-4xl">{title}</h2>
        {text && <p className="mt-3 text-lg text-slate">{text}</p>}
      </div>
      {href && <ArrowLink href={href}>{linkText}</ArrowLink>}
    </div>
  );
}

export function ArrowLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group/link inline-flex items-center gap-2 py-1 font-semibold text-maroon", className)}>
      <span className="title-line">{children}</span>
      <ArrowRight className="size-4 shrink-0 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

export type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow, title, lead, crumbs, children, titleLang, media, banner,
}: {
  eyebrow?: string; title: string; lead?: string; crumbs: Crumb[]; children?: React.ReactNode; titleLang?: string; media?: React.ReactNode;
  /** Full-width photo behind the header; text switches to white over a dark gradient. */
  banner?: { src: string; alt?: string; position?: string };
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: c.href ? SITE.url + c.href : undefined,
    })),
  };
  return (
    <header className={cn("border-b", banner ? "relative isolate overflow-hidden bg-slate-950 text-white" : "bg-paper")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {banner && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image src={banner.src} alt="" fill priority sizes="100vw" className={cn("object-cover", banner.position ?? "object-center")} />
          <div className="absolute inset-0 bg-linear-to-r from-slate-950/85 via-slate-950/60 to-slate-950/20" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-slate-950/70 to-transparent" />
        </div>
      )}
      <div className={cn("wrap pt-6 pb-12 md:pb-16", banner && "pt-6 pb-16 md:pt-8 md:pb-24")}>
        <Breadcrumb className={cn("mb-10", banner && "md:mb-20 [&_a]:text-white/80 [&_a:hover]:text-white [&_li]:text-white/80 [&_[aria-current=page]]:text-white")}>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            {crumbs.map((c) => (
              <span key={c.label} className="contents">
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  {c.href ? (
                    <BreadcrumbLink render={<Link href={c.href} />}>{c.label}</BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage className="max-w-[18rem] truncate">{c.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
              </span>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
        <div className={cn(media && "grid items-center gap-12 md:grid-cols-[minmax(0,20rem)_1fr] lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-20")}>
          {media}
          <div>
            {eyebrow && <Eyebrow className={cn("mb-4", banner && "text-white/90")}>{eyebrow}</Eyebrow>}
            <h1 lang={titleLang} className={cn("max-w-4xl text-[2.125rem] leading-[1.15] font-bold md:text-5xl", banner && "drop-shadow-lg")}>{title}</h1>
            {lead && <p className={cn("mt-5 max-w-2xl text-lg text-slate md:text-xl", banner && "text-white/90 drop-shadow-md")}>{lead}</p>}
            {children}
          </div>
        </div>
      </div>
    </header>
  );
}
