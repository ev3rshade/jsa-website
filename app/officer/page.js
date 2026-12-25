import Link from "next/link";
import { getTodaysRun, listRuns, listUsers } from "@/lib/store";
import { setDistanceAction, startRunAction, updateMemberAction } from "@/app/actions";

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
          </>
        ) : (
          <form action={startRunAction} className="row">
            <input name="title" placeholder="Run title" aria-label="Run title" />
            <button className="button">Start today's run</button>
          </form>
        )}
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
