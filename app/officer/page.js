import Link from "next/link";
import { formatEventTime } from "@/lib/site";
import { getTodaysRun, listRuns, listUpcomingEvents, listUsers, today } from "@/lib/store";
import { addEventAction, deleteEventAction, finishRunAction, setDistanceAction, startRunAction, updateMemberAction } from "@/app/actions";

export const dynamic = "force-dynamic";

export default function Officer() {
  const todaysRun = getTodaysRun();
  return (
    <div className="stack">
      <h1>Officer tools</h1>

      <section className="panel stack">
        <h2>Today's run</h2>
        {todaysRun ? (
          <>
            <p>{todaysRun.title} is open for check-ins.</p>
            <Link className="button" href="/officer/scan">Scan member cards</Link>
            <form action={finishRunAction} className="stack">
              <input type="hidden" name="runId" value={todaysRun.id} />
              <button className="button outline">Finish today's run</button>
            </form>
          </>
        ) : (
          <form action={startRunAction} className="row">
            <input name="title" placeholder="Run title" aria-label="Run title" />
            <button className="button">Start today's run</button>
          </form>
        )}
      </section>

      <section className="panel stack">
        <h2>Calendar</h2>
        <form action={addEventAction} className="stack">
          <input name="title" placeholder="Event title" aria-label="Event title" required />
          <input name="startsAt" type="datetime-local" min={`${today()}T00:00`} aria-label="Event date and time" required />
          <input name="place" placeholder="Meeting spot" aria-label="Meeting spot" required />
          <button className="button">Add to calendar</button>
        </form>
        <table>
          <tbody>
            {listUpcomingEvents().map((event) => (
              <tr key={event.id}>
                <td>{formatEventTime(event.startsAt)}<br />{event.title}<br />{event.place}</td>
                <td>
                  <form action={deleteEventAction}>
                    <input type="hidden" name="eventId" value={event.id} />
                    <button className="button outline" aria-label={`Delete ${event.title}`}>Delete</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel">
        <h2>Runs and mileage</h2>
        <table>
          <tbody>
            {listRuns().map((run) => (
              <tr key={run.id}>
                <td>{run.date}<br />{run.title}</td>
                <td>
                  <form action={setDistanceAction} className="row">
                    <input type="hidden" name="runId" value={run.id} />
                    <input name="distanceMi" type="number" step="0.1" min="0" max="100" defaultValue={run.distanceMi ?? ""} aria-label={`Miles for ${run.title}`} style={{ width: "5rem" }} required />
                    <button className="button outline">Save</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel">
        <h2>Members</h2>
        <table>
          <tbody>
            {listUsers().map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>
                  <form action={updateMemberAction} className="row">
                    <input type="hidden" name="userId" value={user.id} />
                    <select name="status" defaultValue={user.status} aria-label={`Status for ${user.name}`}>
                      <option value="active">Active</option>
                      <option value="alumni">Alumni</option>
                    </select>
                    <select name="role" defaultValue={user.role} aria-label={`Role for ${user.name}`}>
                      <option value="member">Member</option>
                      <option value="officer">Officer</option>
                    </select>
                    <button className="button outline">Save</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
