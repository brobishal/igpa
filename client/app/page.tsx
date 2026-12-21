import { Flagship } from "@/components/site/flagship";
import { Newsletter } from "@/components/site/newsletter";
import { Events, FocusAreas, Hero, Latest, ListenWatch, Partners, Stats, Team, WhereWeWork } from "@/components/sections/home";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Partners />
      <Latest />
      <FocusAreas />
      <Flagship />
      <WhereWeWork />
      <ListenWatch />
      <Team />
      <Events />
      <Newsletter />
    </>
  );
}
