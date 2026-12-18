import type { Metadata } from "next";
import Link from "next/link";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { FocusTiles } from "@/components/site/focus-tiles";
import { Newsletter } from "@/components/site/newsletter";

export const metadata: Metadata = { title: "Who we are", description: "A Nepali not-for-profit policy institute." };

const LINKS = [
  ["/about/how-we-work", "Method", "How we work", "Evidence, dialogue and practical help."],
  ["/about/governance", "Governance", "Governance and compliance", "Registration, audit, tax clearance and policies."],
  ["/about/partners", "Partners", "Who we work with", "Clients, funders and research partners since 2022."],
  ["/about/opportunities", "Opportunities", "Work with us", "Researchers, interns and consultants."],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" crumbs={[{ label: "About" }]} title="We work on how government decides and delivers." lead="The Institute for Government and Public Affairs is a Nepali not-for-profit policy institute. We work on the laws, institutions, money and people that turn policy into results, at federal, provincial and local level." />
      <Band>
        <div className="max-w-2xl font-serif text-[1.1875rem] leading-[1.7]">
          <p>Our work combines three things: research, non-partisan dialogue with those who make and apply policy, and practical support to government. We have worked with federal ministries and four provincial governments, and with The Asia Foundation, the National Democratic Institute, Mercy Corps, the International Labour Organization, Swisscontact and Heifer.</p>
          <p className="mt-5">We are registered with the Office of the Company Registrar (no. 281260/078/079, January 2022) and based in Lainchaur, Kathmandu.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map(([href, label, title, text]) => (
            <Link key={href} href={href} className="group reveal rounded-2xl border p-6 transition hover:-translate-y-1 hover:border-maroon/40 hover:shadow-lg">
              <span className="text-xs font-semibold tracking-wider text-maroon uppercase">{label}</span>
              <h2 className="mt-3 text-xl font-semibold group-hover:text-maroon">{title}</h2>
              <p className="mt-2 text-sm text-slate">{text}</p>
            </Link>
          ))}
        </div>
      </Band>
      <Band tone="paper"><SectionHead title="Our focus areas" /><FocusTiles /></Band>
      <Newsletter />
    </>
  );
}
