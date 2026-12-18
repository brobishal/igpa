"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV } from "@/content/site";
import { cn } from "@/lib/utils";

function SearchForm({ onDone, autoFocus }: { onDone: () => void; autoFocus?: boolean }) {
  const router = useRouter();
  return (
    <form
      role="search"
      className="flex items-center gap-2 rounded-full border bg-white p-1.5 pl-4 shadow-sm transition focus-within:border-maroon/40 focus-within:shadow-md"
      onSubmit={(e) => {
        e.preventDefault();
        const q = String(new FormData(e.currentTarget).get("q") ?? "");
        router.push(`/search?q=${encodeURIComponent(q)}`);
        onDone();
      }}
    >
      <Search className="size-4 shrink-0 text-slate" aria-hidden="true" />
      <Input name="q" type="search" autoFocus={autoFocus} aria-label="Search" placeholder="Search publications, projects and people" className="h-9 min-w-0 flex-1 border-0 bg-transparent px-1 text-base shadow-none focus-visible:ring-0" />
      <Button type="submit" className="h-9 rounded-full px-5">Search</Button>
    </form>
  );
}

export function Header() {
  const pathname = usePathname();
  const nepali = pathname === "/ne";
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [instant, setInstant] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Short delays stop the panel flashing as the pointer crosses the menu.
  const showMenu = (href: string, wait: number) => {
    clearTimeout(timer.current);
    if (open) {
      // Moving between menus swaps the content with no fade.
      setInstant(true);
      setOpen(href);
    } else {
      timer.current = setTimeout(() => {
        setInstant(false);
        setOpen(href);
      }, wait);
    }
  };
  const hideMenu = (wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setInstant(false);
      setOpen(null);
    }, wait);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus after navigating.
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setMenu(false);
    setSearch(false);
    setOpen(null);
  }

  const active = (match: readonly string[]) => match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
  const langLink = (on: boolean) => cn("rounded-full px-3 py-1.5 font-medium transition-colors", on ? "bg-white text-maroon shadow-sm" : "text-slate hover:text-ink");

  return (
    <header className={cn("sticky top-0 z-40 border-b bg-white/85 backdrop-blur-xl transition-shadow duration-300 supports-backdrop-filter:bg-white/75", scrolled ? "shadow-[0_12px_32px_-22px_rgba(53,9,11,0.45)]" : "border-transparent")}>
      <div className="h-[3px] bg-maroon" aria-hidden="true" />
      <div className="wrap flex h-20 items-center gap-4">
        <Link href={nepali ? "/ne" : "/"} className="shrink-0">
          <Image src="/brand/logo.png" alt="The Institute for Government and Public Affairs, home" width={1600} height={780} loading="eager" className="h-12 w-auto sm:h-16" />
        </Link>

        <nav aria-label="Main" className="mx-auto hidden self-stretch xl:block">
          <ul className="flex h-full items-stretch gap-0.5">
            {NAV.map((item) => {
              const expanded = open === item.href;
              return (
                // Not positioned, so the panel spans the whole header rather than this item.
                <li
                  key={item.href}
                  className="flex items-center"
                  onMouseEnter={() => showMenu(item.href, 100)}
                  onMouseLeave={() => hideMenu(200)}
                  onFocus={() => showMenu(item.href, 0)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) hideMenu(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") hideMenu(0);
                  }}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("a")) hideMenu(0);
                  }}
                >
                  <Link
                    href={item.href}
                    lang={nepali ? "ne" : undefined}
                    aria-current={active(item.match) ? "page" : undefined}
                    className={cn(
                      "relative flex items-center gap-1 rounded-full px-3 py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-colors",
                      "after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-maroon after:transition-transform after:duration-300",
                      active(item.match) && "text-maroon after:scale-x-100",
                      expanded && "bg-paper text-maroon",
                    )}
                  >
                    {nepali ? item.ne : item.label}
                    <ChevronDown className={cn("size-3.5 opacity-40 transition-transform duration-200", expanded && "rotate-180 opacity-80")} aria-hidden="true" />
                  </Link>

                  <div className={cn("absolute inset-x-0 top-full border-t bg-white shadow-[0_30px_40px_-30px_rgba(53,9,11,0.35)]", instant ? "transition-none" : "transition-[opacity,translate,visibility] duration-200", expanded ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0")}>
                    <div className="wrap grid min-h-[22.5rem] grid-cols-[18rem_1fr] gap-12 py-10">
                      <div className="border-r pr-10">
                        <p className="font-serif text-2xl font-bold" lang={nepali ? "ne" : undefined}>{nepali ? item.ne : item.label}</p>
                        <p className="mt-3 text-sm leading-relaxed text-slate">{item.blurb}</p>
                        <Link href={item.href} className="group/all mt-5 inline-flex items-center gap-2 text-sm font-semibold text-maroon">
                          {item.label} overview
                          <ArrowRight className="size-4 transition-transform group-hover/all:translate-x-1" aria-hidden="true" />
                        </Link>
                      </div>
                      <ul className="grid grid-cols-3 content-start gap-x-6 gap-y-2">
                        {item.children.map(([label, href, text]) => (
                          <li key={label}>
                            <Link href={href} className="group/item block h-full rounded-xl p-4 transition-colors hover:bg-paper">
                              <span className="flex items-center gap-2 font-semibold group-hover/item:text-maroon">
                                {label}
                                <ArrowRight className="size-4 shrink-0 -translate-x-1 opacity-0 transition group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100" aria-hidden="true" />
                              </span>
                              <span className="mt-1 block text-sm text-slate">{text}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <Button variant="ghost" size="icon-lg" className="size-10 rounded-full" aria-label="Search" aria-expanded={search} onClick={() => setSearch((v) => !v)}>
            {search ? <X className="size-5" /> : <Search className="size-5" />}
          </Button>
          <div className="hidden rounded-full bg-paper p-1 text-xs md:flex" role="group" aria-label="Language">
            <Link href="/" className={langLink(!nepali)}>English</Link>
            <Link href="/ne" lang="ne" className={langLink(nepali)}>नेपाली</Link>
          </div>
          <Link href="/subscribe" lang={nepali ? "ne" : undefined} className={cn(buttonVariants(), "hidden h-10 rounded-full px-5 font-semibold shadow-md shadow-maroon/20 hover:-translate-y-px hover:shadow-lg hover:shadow-maroon/25 sm:inline-flex")}>
            {nepali ? "सदस्यता" : "Subscribe"}
          </Link>

          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger render={<Button variant="ghost" size="icon-lg" className="size-10 rounded-full xl:hidden" aria-label="Menu" />}>
              <Menu className="size-6" />
            </SheetTrigger>
            <SheetContent side="right" className="overflow-y-auto p-6 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
              <SheetTitle className="font-serif text-xl font-bold">Menu</SheetTitle>
              <SearchForm onDone={() => setMenu(false)} />
              <nav aria-label="Mobile" className="divide-y">
                {NAV.map((item) => (
                  <div key={item.href} className="py-3">
                    <Link href={item.href} onClick={() => setMenu(false)} lang={nepali ? "ne" : undefined} className="block py-1 font-serif text-xl font-semibold">
                      {nepali ? item.ne : item.label}
                    </Link>
                    <ul className="flex flex-wrap gap-x-4">
                      {item.children.map(([label, href]) => (
                        <li key={label}>
                          <Link href={href} onClick={() => setMenu(false)} className="block py-1.5 text-sm text-slate hover:text-maroon">{label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
              <div className="flex gap-4 text-base">
                <Link href="/" onClick={() => setMenu(false)}>English</Link>
                <Link href="/ne" lang="ne" onClick={() => setMenu(false)}>नेपाली</Link>
              </div>
              <Link href="/subscribe" onClick={() => setMenu(false)} className={cn(buttonVariants(), "h-11 shrink-0 rounded-full font-semibold")}>Subscribe</Link>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {search && (
        <div className="animate-in border-t bg-paper/90 py-4 duration-200 fade-in slide-in-from-top-2">
          <div className="wrap"><SearchForm autoFocus onDone={() => setSearch(false)} /></div>
        </div>
      )}
    </header>
  );
}
