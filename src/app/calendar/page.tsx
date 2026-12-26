import Link from "next/link";
import { addEventAction, deleteEventAction, finishRunAction, startRunAction } from "@/app/actions";
import { currentUser } from "@/lib/session";
import { formatEventTime } from "@/lib/site";
import { getTodaysRun, listUpcomingEvents, today } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function Calendar() {
  const [events, user, todaysRun] = await Promise.all([listUpcomingEvents(), currentUser(), getTodaysRun()]);
  const isOfficer = user?.role === "officer";
  return (
    <>
      <h1>Calendar</h1>
      {isOfficer && todaysRun && (
        <section className="panel stack">
          <h2>Today's run</h2>
          <p>{todaysRun.title} is open for check-ins.</p>
          <Link className="button" href="/officer/scan">Scan member cards</Link>
          <form action={finishRunAction} className="stack">
            <input type="hidden" name="runId" value={todaysRun.id} />
            <button className="button outline">Finish today's run</button>
          </form>
        </section>
      )}
      {isOfficer && (
        <details>
          <summary className="button">Add event</summary>
          <form action={addEventAction} className="panel stack">
            <label className="stack">
              Event title
              <input name="title" pattern=".*\S.*" title="Enter an event title" required />
            </label>
            <label className="stack">
              Date and time
              <input name="startsAt" type="datetime-local" min={`${today()}T00:00`} required />
            </label>
            <label className="stack">
              Meeting spot
              <input name="place" pattern=".*\S.*" title="Enter a meeting spot" required />
            </label>
            <button className="button">Add to calendar</button>
          </form>
        </details>
      )}
      {events.length === 0 ? (
        <p className="panel">No runs scheduled yet. Check back soon.</p>
      ) : (
        <ul className="stack events">
          {events.map((event) => (
            <li key={event.id} className="card">
              <time dateTime={event.startsAt}>{formatEventTime(event.startsAt)}</time>
              <h2>{event.title}</h2>
              <div>{event.place}</div>
              {isOfficer && (
                <div className="row">
                  {!todaysRun && event.startsAt.startsWith(today()) && (
                    <form action={startRunAction}>
                      <input type="hidden" name="eventId" value={event.id} />
                      <button className="button outline" aria-label={`Start run: ${event.title}`}>Start run</button>
                    </form>
                  )}
                  <form action={deleteEventAction}>
                    <input type="hidden" name="eventId" value={event.id} />
                    <button className="button" aria-label={`Delete ${event.title}`}>Delete</button>
                  </form>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
