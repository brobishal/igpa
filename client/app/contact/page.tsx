import type { Metadata } from "next";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Band, PageHero } from "@/components/site/blocks";
import { ContactForm } from "@/components/forms/contact";
import { Newsletter } from "@/components/site/newsletter";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with the Institute in Lainchaur, Kathmandu." };

export default function Contact() {
  const items = [
    [MapPin, "Address", SITE.address, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Lainchaur, Kathmandu")}`, "Get directions"],
    [Mail, "Email", SITE.email, `mailto:${SITE.email}`, "Write to us"],
    [Phone, "Phone", SITE.phone, SITE.phoneHref, "Call us"],
  ] as const;
  return (
    <>
      <PageHero crumbs={[{ label: "Contact" }]} title="Get in touch" lead="Tell us what you are working on. We reply within two working days." />
      <Band>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div className="rounded-2xl border bg-paper p-6 md:p-10">
            <h2 className="text-2xl font-bold md:text-3xl">Send us a message</h2>
            <p className="mt-2 mb-8 text-slate">All fields are needed unless marked optional.</p>
            <ContactForm />
          </div>
          <div className="self-start border-t-2 border-maroon pt-5 lg:sticky lg:top-28">
            <h2 className="text-2xl font-bold md:text-3xl">Contact details</h2>
            <ul className="mt-4 divide-y">
              {items.map(([Icon, label, value, href, action]) => (
                <li key={label}>
                  <a href={href} className="group flex gap-4 py-6">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-maroon text-white transition-colors group-hover:bg-deep">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-slate">{label}</span>
                      <span className="block text-lg font-semibold break-words">{value}</span>
                      <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-maroon">
                        <span className="title-line">{action}</span>
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>
      <iframe
        title={`Google Map of ${SITE.address}`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&z=16&output=embed`}
        className="block h-96 w-full border-y bg-paper md:h-[28rem]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <Newsletter />
    </>
  );
}
