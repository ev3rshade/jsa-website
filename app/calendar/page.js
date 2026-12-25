import { formatEventTime } from "@/lib/site";
import { listUpcomingEvents } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function Calendar() {
  const events = await listUpcomingEvents();
  return (
    <>
      <h1>Calendar</h1>
      {events.length === 0 ? (
        <p className="panel">No runs scheduled yet. Check back soon.</p>
      ) : (
        <ul className="stack events">
          {events.map((event) => (
            <li key={event.id} className="card">
              <time dateTime={event.startsAt}>{formatEventTime(event.startsAt)}</time>
              <h2>{event.title}</h2>
              <div>{event.place}</div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
