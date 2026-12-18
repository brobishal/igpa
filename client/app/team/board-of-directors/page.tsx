import type { Metadata } from "next";
import { PageHero } from "@/components/site/blocks";
import { TeamGroup } from "../group";

export const metadata: Metadata = { title: "Board of directors", description: "The board that governs the Institute." };

export default function Board() {
  return (
    <>
      <PageHero crumbs={[{ label: "Team", href: "/team" }, { label: "Board of directors" }]} title="Board of directors" lead="Who governs the Institute." />
      <TeamGroup group="board" />
    </>
  );
}
