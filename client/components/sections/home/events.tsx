import { ArrowLink, Band, Eyebrow } from "@/components/site/blocks";
import { EventsSlider } from "@/components/sections/home/events-slider";
import { EVENTS } from "@/content/site";

export function Events() {
  const events = EVENTS.map(({ slug, type, year, title, place }) => ({ slug, type, year, title, place }));
  return (
    <Band tone="paper">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <Eyebrow>Events</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">One table,<br />the same terms for all</h2>
          <p className="mt-4 max-w-xl text-lg text-slate">Dialogues and roundtables that bring officials, legislators, business and civil society together.</p>
          <ArrowLink href="/events" className="mt-6">All events</ArrowLink>
        </div>
        <EventsSlider events={events} />
      </div>
    </Band>
  );
}
