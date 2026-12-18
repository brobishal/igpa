import type { Metadata } from "next";
import { CalendarDays, Mail, Mic, Rss } from "lucide-react";
import { Band, PageHero } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";
import { EPISODES } from "@/content/site";

export const metadata: Metadata = { title: "Subscribe", description: "Choose how you hear from the Institute." };

const WAYS = [
  [Mail, "Email", "The Institute Monthly and new publication alerts."],
  [CalendarDays, "Events", "Invitations and recordings of our dialogues."],
  [Mic, "Podcast", "How Nepal Decides, a monthly conversation."],
  [Rss, "RSS", "All new items, in your feed reader."],
] as const;

export default function Subscribe() {
  return (
    <>
      <PageHero crumbs={[{ label: "Subscribe" }]} title="Follow our work" lead="Choose how you want to hear from us." />
      <Newsletter />
      <Band>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WAYS.filter(([, title]) => title !== "Podcast" || EPISODES.length > 0).map(([Icon, title, text]) => (
            <li key={title} className="rounded-2xl border p-6">
              <Icon className="size-7 text-maroon" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-slate">{text}</p>
              {title === "RSS" && <a href="/feed.xml" className="mt-3 inline-block font-semibold text-maroon underline">Open the feed</a>}
            </li>
          ))}
        </ul>
      </Band>
    </>
  );
}
