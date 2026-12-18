"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { SITE } from "@/content/site";
import { cn } from "@/lib/utils";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <Button
      variant="outline"
      className="h-9 gap-1.5 rounded-full px-3.5"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 2000);
      }}
    >
      {done ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-live="polite">{done ? "Copied" : label}</span>
    </Button>
  );
}

export function ShareBar({ title, className }: { title: string; className?: string }) {
  const url = SITE.url + usePathname();
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["X", `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["WhatsApp", `https://wa.me/?text=${t}%20${u}`],
    ["Email", `mailto:?subject=${t}&body=${u}`],
  ];
  return (
    <div className={cn("rounded-2xl border p-5", className)}>
      <h2 className="mb-3 font-sans text-xs font-semibold tracking-[0.12em] text-slate uppercase">Share</h2>
      <div className="flex flex-wrap gap-2">
        <CopyButton text={url} label="Copy link" />
        {links.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" className={cn(buttonVariants({ variant: "outline" }), "h-9 rounded-full px-3.5")}>{label}</a>
        ))}
      </div>
    </div>
  );
}
