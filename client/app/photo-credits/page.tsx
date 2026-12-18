import type { Metadata } from "next";
import { Band, PageHero } from "@/components/site/blocks";

export const metadata: Metadata = { title: "Photo credits" };

// Creative Commons licences require the author, source and licence to be shown.
const PHOTOS = [
  ["Hills of Nepal", "Pranish subedi", "BY-SA 4.0", "Click_of_hills.jpg"],
  ["Weather and flood alert station at Tso Rolpa", "Kapilkhatri19", "BY-SA 3.0", "Flood_alert_equipment_at_Tso-Rolpa.jpg"],
];

export default function PhotoCredits() {
  return (
    <>
      <PageHero crumbs={[{ label: "Photo credits" }]} title="Photo credits" lead="Photos of fieldwork and dialogue are the Institute's own. The two below illustrate topics; they come from Wikimedia Commons and have been cropped or resized." />
      <Band>
        <ul className="border-b">
          {PHOTOS.map(([title, author, licence, file]) => (
            <li key={file} className="border-t py-4">
              <a href={`https://commons.wikimedia.org/wiki/File:${file}`} className="font-semibold text-maroon hover:underline">{title}</a>
              <span className="block text-sm text-slate">
                {author}, <a href={`https://creativecommons.org/licenses/by-sa/${licence.split(" ")[1]}/`} className="underline">CC {licence}</a>
              </span>
            </li>
          ))}
        </ul>
      </Band>
    </>
  );
}
