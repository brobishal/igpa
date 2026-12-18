import type { Metadata } from "next";
import { PageHero } from "@/components/site/blocks";
import { TeamGroup } from "../group";

export const metadata: Metadata = { title: "Advisers and associates", description: "Advisers and associates of the Institute." };

export default function Advisers() {
  return (
    <>
      <PageHero crumbs={[{ label: "Team", href: "/team" }, { label: "Advisers and associates" }]} title="Advisers and associates" lead="Who advises us." />
      <TeamGroup group="advisers" />
    </>
  );
}
