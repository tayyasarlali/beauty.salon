

import { events } from "../lib/data";
import EventCard from "../components/eventCard";

export default function Events() {
  return (
    <div>
      <h2 className="text-3xl font-bold">Events</h2>
      <p className="mt-2 text-sm text-gray-600">Upcoming events and promotions.</p>

      <div className="grid gap-4 mt-4 md:grid-cols-2">
        {events.map(ev => <EventCard key={ev.id} ev={ev} />)}
      </div>
    </div>
  );
}
