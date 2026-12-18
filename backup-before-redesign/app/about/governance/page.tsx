import type { Metadata } from "next";
import { ArrowLink, Band, PageHero } from "@/components/site/blocks";
import { Newsletter } from "@/components/site/newsletter";
import { Table, TableBody, TableCell, TableHead, TableRow } from "@/components/ui/table";

export const metadata: Metadata = { title: "Governance and compliance", description: "Legal form, registration, audit and policies." };

const ROWS = [
  ["Legal form", "Not-for-profit company"],
  ["Registration", "Office of the Company Registrar, no. 281260/078/079 (January 2022)"],
  ["PAN", "610188925"],
  ["Audited accounts", "FY 2082/83, audited by H.G.S. Associates"],
  ["Tax clearance", "FY 2081/82"],
  ["Social Welfare Council", "Member"],
  ["Policies in place", "Financial management; human resources; workplace harassment; gender equality, disability and social inclusion (GEDSI)"],
];

export default function Governance() {
  return (
    <>
      <PageHero eyebrow="Governance and compliance" crumbs={[{ label: "About", href: "/about" }, { label: "Governance" }]} title="How we are governed and held to account" lead="The Institute is a not-for-profit company governed by a six-member board of directors. Its accounts are independently audited and available on request." />
      <Band>
        <div className="max-w-3xl">
          <div className="overflow-hidden rounded-2xl border">
            <Table>
              <TableBody>
                {ROWS.map(([k, v]) => (
                  <TableRow key={k}>
                    <TableHead scope="row" className="w-32 p-4 align-top whitespace-normal text-slate sm:w-56">{k}</TableHead>
                    <TableCell className="p-4 text-base whitespace-normal">{v}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <h2 className="mt-12 text-2xl font-bold">How our work is funded</h2>
          <p className="mt-4">Our income comes from commissioned research and advisory assignments for development partners and government. The client is named on every project page.</p>
          <ArrowLink href="/people#board" className="mt-4">Board of directors</ArrowLink>
        </div>
      </Band>
      <Newsletter />
    </>
  );
}
