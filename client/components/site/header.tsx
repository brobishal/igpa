"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { SearchPanel } from "@/components/site/search-panel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV } from "@/content/site";
import { isShown } from "@/lib/content";
import { cn } from "@/lib/utils";

const MENU = NAV.filter((s) => isShown(s.href)).map((s) => ({ ...s, children: s.children.filter(([, href]) => isShown(href)) }));

function SearchForm({ onDone }: { onDone: () => void }) {
  const router = useRouter();
  return (
    <form
      role="search"
      className="flex items-center gap-2 rounded-sm border bg-white p-1.5 pl-4 text-ink shadow-sm transition focus-within:border-maroon/40 focus-within:shadow-md"
      onSubmit={(e) => {
        e.preventDefault();
        const q = String(new FormData(e.currentTarget).get("q") ?? "");
        router.push(`/search?q=${encodeURIComponent(q)}`);
        onDone();
      }}
    >
      <Search className="size-4 shrink-0 text-slate" aria-hidden="true" />
      <Input name="q" type="search" aria-label="Search" placeholder="Search publications, projects and people" className="h-9 min-w-0 flex-1 border-0 bg-transparent px-1 text-base shadow-none focus-visible:ring-0" />
      <Button type="submit" className="h-9 rounded-sm px-5">Search</Button>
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
    if (search) return;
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
    const onScroll = () => setScrolled(window.scrollY > 96);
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

  const closeSearch = useCallback(() => setSearch(false), []);

  const active = (match: readonly string[]) => match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
  const langLink = (on: boolean) => cn("rounded-sm px-3 py-1.5 font-medium transition-colors", on ? "bg-white text-maroon" : "text-white/80 hover:text-white");
  const home = nepali ? "/ne" : "/";
  const iconButton = "size-10 rounded-sm hover:bg-white/12 hover:text-white aria-expanded:bg-white/12 aria-expanded:text-white";
  const searchButton = (className: string) => (
    <Button variant="ghost" size="icon-lg" className={cn(iconButton, className)} aria-label="Search" aria-expanded={search} onClick={() => {
      hideMenu(0);
      setSearch((v) => !v);
    }}>
      {search ? <X className="size-5" /> : <Search className="size-5" />}
    </Button>
  );

  return (
    // Two rows from xl up: brand and tagline, then menu and search. The top row scrolls away and the menu stays pinned.
    <header className={cn("sticky top-0 z-40 bg-maroon text-white transition-shadow duration-300 xl:-top-24", scrolled && "shadow-header")}>
      <div className="relative">
        <div className="wrap relative flex h-24 items-center gap-4">
        <Link href={home} className="flex shrink-0 items-center">
          <Image src="/brand/logo-full.png" alt="The Institute for Government and Public Affairs" width={240} height={117} loading="eager" className="h-16 w-auto brightness-0 invert drop-shadow-[0_0_0.6px_white] xl:h-20" />
        </Link>

        <div className="ml-auto flex items-center gap-2">
          {searchButton("xl:hidden")}
          <p className="hidden border-l-2 border-white/50 pl-4 font-serif text-xl text-white xl:block" lang={nepali ? "ne" : undefined}>
            {nepali ? "सरकारले कसरी निर्णय गर्छ र काम गर्छ" : "How government decides and delivers"}
          </p>
            {/* <div className="hidden rounded-sm bg-white/12 p-1 text-xs md:flex" role="group" aria-label="Language">
              <Link href="/" className={langLink(!nepali)}>English</Link>
              <Link href="/ne" lang="ne" className={langLink(nepali)}>नेपाली</Link>
            </div> */}
          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger render={<Button variant="ghost" size="icon-lg" className={cn(iconButton, "xl:hidden")} aria-label="Menu" />}>
              <Menu className="size-6" />
            </SheetTrigger>
            <SheetContent side="right" className="overflow-y-auto p-6 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
              <SheetTitle className="font-serif text-xl font-bold">Menu</SheetTitle>
              <SearchForm onDone={() => setMenu(false)} />
              <nav aria-label="Mobile" className="divide-y">
                {MENU.map((item) => (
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
                <div className="py-3">
                  <Link href="/contact" onClick={() => setMenu(false)} lang={nepali ? "ne" : undefined} className="block py-1 font-serif text-xl font-semibold">
                    {nepali ? "सम्पर्क" : "Contact"}
                  </Link>
                </div>
              </nav>
              <div className="flex gap-4 text-base">
                <Link href="/" onClick={() => setMenu(false)}>English</Link>
                <Link href="/ne" lang="ne" onClick={() => setMenu(false)}>नेपाली</Link>
              </div>           
               </SheetContent>
          </Sheet>
        </div>
        </div>
      </div>

      {/* Cream at the top of the page; maroon once scrolled, so the pinned menu stands out. The switch is instant: fading or sliding makes the menu flicker. */}
      <div className={cn("hidden xl:block", scrolled ? "bg-maroon text-white" : "bg-cream border text-maroon")}>
        <div className="wrap flex h-12 items-center">
          <nav aria-label="Main" className="self-stretch">
            <ul className="-ml-3 flex h-full items-stretch gap-2">
              {MENU.map((item) => {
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
                        "relative flex items-center gap-1 rounded-sm px-3 py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-[background-color]",
                        "after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-sm after:transition-transform after:duration-300",
                        active(item.match) && "after:scale-x-100",
                        scrolled ? "after:bg-white" : "after:bg-maroon",
                        expanded && (scrolled ? "bg-white/12" : "bg-maroon/10"),
                      )}
                    >
                      {nepali ? item.ne : item.label}
                      <ChevronDown className={cn("size-3.5 opacity-60 transition-transform duration-200", expanded && "rotate-180 opacity-100")} aria-hidden="true" />
                    </Link>

                    <div className={cn("absolute inset-x-0 top-full border-t bg-white text-ink shadow-menu", instant ? "transition-none" : "transition-[opacity,translate,visibility] duration-200", expanded ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0")}>
                      <div className="wrap grid min-h-[22.5rem] grid-cols-[18rem_1fr] gap-12 py-10">
                        <div className="border-r pr-10">
                          <p className="font-serif text-2xl font-bold" lang={nepali ? "ne" : undefined}>{nepali ? item.ne : item.label}</p>
                          <p className="mt-3 text-sm leading-relaxed text-slate">{item.blurb}</p>
                          <Link href={item.href} className="group/all mt-5 inline-flex items-center gap-2 text-sm font-semibold text-maroon">
                            {item.label} overview
                            <ArrowRight className="size-4 transition-transform group-hover/all:translate-x-1" aria-hidden="true" />
                          </Link>
                          {item.image && <Image quality={90} src={item.image} alt="" width={576} height={324} sizes="288px" className="mt-6 aspect-video w-full rounded-sm object-cover" />}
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

          <Link
            href="/contact"
            lang={nepali ? "ne" : undefined}
            aria-current={active(["/contact"]) ? "page" : undefined}
            className={cn(
              "relative ml-2 rounded-sm px-3 py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-[background-color]",
              "after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-sm",
              scrolled ? "hover:bg-white/12" : "hover:bg-maroon/10",
              active(["/contact"]) && (scrolled ? "after:bg-white" : "after:bg-maroon"),
            )}
          >
            {nepali ? "सम्पर्क" : "Contact"}
          </Link>

          {searchButton(cn("ml-auto transition-[background-color]", !scrolled && "hover:bg-maroon/10 hover:text-maroon aria-expanded:bg-maroon/10 aria-expanded:text-maroon"))}
        </div>
      </div>

      {search && <SearchPanel onClose={closeSearch} />}
    </header>
  );
}
