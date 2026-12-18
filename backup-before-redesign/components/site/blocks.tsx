import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";
import { SITE } from "@/content/site";
import { Ridge } from "./ridge";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] text-maroon uppercase", className)}>
      <span className="h-px w-6 bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}

export function Band({
  children, tone = "white", className, id,
}: { children: React.ReactNode; tone?: "white" | "paper"; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("py-14 md:py-24", tone === "paper" && "bg-paper", className)}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow, title, text, href, linkText,
}: { eyebrow?: string; title: string; text?: string; href?: string; linkText?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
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
      <span className="underline-offset-4 group-hover/link:underline">{children}</span>
      <ArrowRight className="size-4 shrink-0 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

export type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow, title, lead, crumbs, children, titleLang,
}: {
  eyebrow?: string; title: string; lead?: string; crumbs: Crumb[]; children?: React.ReactNode; titleLang?: string;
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
    <header className="relative overflow-hidden bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="wrap relative z-10 pt-6 pb-20 md:pb-28">
        <Breadcrumb className="mb-10">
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
        {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
        <h1 lang={titleLang} className="max-w-4xl text-[2.125rem] leading-[1.15] font-bold md:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-slate md:text-xl">{lead}</p>}
        {children}
      </div>
      <Ridge className="absolute inset-x-0 bottom-0 h-12 text-white md:h-20" />
    </header>
  );
}
