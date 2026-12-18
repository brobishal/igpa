import type { Metadata } from "next";
import { Band, PageHero } from "@/components/site/blocks";
import { FocusTiles } from "@/components/site/focus-tiles";

export const metadata: Metadata = { title: "नेपाली" };

export default function Nepali() {
  return (
    <div lang="ne">
      <PageHero crumbs={[{ label: "नेपाली" }]} eyebrow="सरकार तथा सार्वजनिक मामिला प्रतिष्ठान · काठमाडौं" title="सरकारले कसरी निर्णय गर्छ र कसरी कार्यान्वयन गर्छ भन्ने विषयमा हामी काम गर्छौं।" lead="नीतिलाई नतिजामा बदल्ने कानुन, संस्था, पैसा र मानिस — संघ, प्रदेश र स्थानीय तहमा।">
        <p className="mt-6 max-w-2xl rounded-xl bg-white p-4 text-sm">नेपाली संस्करण: मुख्य पृष्ठहरू प्रतिष्ठानले अनुवाद गर्नेछ। हाल मेनु र मुख्य शीर्षक मात्र नेपालीमा छन्।</p>
      </PageHero>
      <Band><div lang="en"><FocusTiles /></div></Band>
    </div>
  );
}
