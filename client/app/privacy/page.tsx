import type { Metadata } from "next";
import { Band, PageHero } from "@/components/site/blocks";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "Privacy" };

export default function Privacy() {
  return (
    <>
      <PageHero crumbs={[{ label: "Privacy" }]} title="Privacy" />
      <Band>
        <div className="grid max-w-2xl gap-4">
          <p>If you subscribe, we use your email address only to send what you chose. You can unsubscribe from any email in one click.</p>
          <p>The contact form opens your own email app; this website does not store your message.</p>
          <p>The contact page shows a map from Google. Loading it sends your IP address and browser details to Google, which may set cookies.</p>
          <p>To ask what we hold about you, or to have it removed, write to <a href={`mailto:${SITE.email}`} className="text-maroon underline">{SITE.email}</a>.</p>
        </div>
      </Band>
    </>
  );
}
