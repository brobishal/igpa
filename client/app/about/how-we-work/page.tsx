import type { Metadata } from "next";
import { Band, PageHero, SectionHead } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";

export const metadata: Metadata = { title: "How we work", description: "Evidence, dialogue and practical help, with inclusion throughout." };

const METHODS = [
  ["Research and analysis", "Mixed-method research: surveys, expenditure tracking, political economy analysis, key informant interviews and legal review."],
  ["Non-partisan dialogue", "Briefings and structured dialogue with officials, legislators, business and civil society, offered on the same terms to all parties."],
  ["Support to government", "Practical products for federal, provincial and local institutions: strategies, guidelines, procedures and draft regulation."],
  ["Inclusion throughout", "Gender equality, disability and social inclusion built into who we consult, who we train and what we recommend."],
];
const BRING = [
  ["Insight into MSMEs", "Close working links with MSME stakeholders, including the Federation of Nepalese Chambers of Commerce and Industry (FNCCI) and the Federation of Women Entrepreneurs’ Associations of Nepal (FWEAN), as well as local government agencies and academic institutions."],
  ["Governance at every level", "Experience with local, provincial and federal governments in Nepal. Members of our team have also prepared municipal economic development strategies, and designed and implemented governance tools in several states of India."],
  ["Research and analysis", "Members of our team have worked with the Ministry of Finance, the Ministry of Industry, Commerce and Supplies, the Ministry of Health and Population, the Ministry of Physical Infrastructure and Transport, OPMCM, the World Bank, WHO, CBM, ICF-NURP and ICIMOD. We design, run and monitor qualitative, quantitative, experimental and non-experimental research."],
  ["Lean management and collaboration", "A lean administration and strong project-cycle management, bringing in industry leaders, sectoral experts, academics and civil society as each assignment requires, to deliver research tailored to the client’s needs."],
];

export default function HowWeWork() {
  return (
    <>
      <PageHero crumbs={[{ label: "About", href: "/about" }, { label: "How we work" }]} title="Evidence, dialogue and practical help, with inclusion throughout." />
      <Band>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {METHODS.map(([title, text], i) => (
            <li key={title} className="rounded-2xl border-t-4 border-maroon bg-paper p-6">
              <span className="font-serif text-4xl text-maroon">{i + 1}</span>
              <h2 className="mt-4 text-xl font-semibold">{title}</h2>
              <p className="mt-3 text-slate">{text}</p>
            </li>
          ))}
        </ol>
      </Band>
      <Band tone="paper">
        <SectionHead title="What we bring" />
        <dl className="grid gap-6 md:grid-cols-2">
          {BRING.map(([title, text]) => (
            <div key={title} className="rounded-2xl border bg-white p-6">
              <dt className="font-serif text-xl font-semibold">{title}</dt>
              <dd className="mt-3 text-slate">{text}</dd>
            </div>
          ))}
        </dl>
      </Band>
      <Newsletter />
    </>
  );
}
