import { Band, SectionHead } from "@/components/site/blocks";
import { FocusTiles } from "@/components/site/focus-tiles";

export function FocusAreas() {
  return (
    <Band tone="paper">
      <SectionHead eyebrow="Focus areas" title="Where we research, convene and advise" text="Six areas, one question: how government decides and delivers." />
      <FocusTiles cards />
    </Band>
  );
}
