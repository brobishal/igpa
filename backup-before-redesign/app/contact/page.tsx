import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Band, PageHero } from "@/components/site/blocks";
import { ContactForm } from "@/components/forms/contact";
import { Newsletter } from "@/components/site/newsletter";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with the Institute in Lainchaur, Kathmandu." };

export default function Contact() {
  const items = [
    [MapPin, "Address", SITE.address, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Lainchaur, Kathmandu")}`],
    [Mail, "Email", SITE.email, `mailto:${SITE.email}`],
    [Phone, "Phone", SITE.phone, SITE.phoneHref],
  ] as const;
  return (
    <>
      <PageHero eyebrow="Contact" crumbs={[{ label: "Contact" }]} title="Get in touch" lead="Tell us what you are working on. We reply within two working days." />
      <Band>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <ContactForm />
          <ul className="grid content-start gap-4">
            {items.map(([Icon, label, value, href]) => (
              <li key={label}>
                <a href={href} className="flex gap-4 rounded-2xl border p-5 transition hover:border-maroon/40 hover:shadow-lg">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-paper text-maroon"><Icon className="size-5" aria-hidden="true" /></span>
                  <span><span className="block text-sm text-slate">{label}</span><span className="font-semibold">{value}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Band>
      <Newsletter />
    </>
  );
}
