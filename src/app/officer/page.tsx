import { setDistanceAction, updateMemberAction } from "@/app/actions";
import { requireOfficer } from "@/lib/session";
import { listRuns, listUsers } from "@/lib/store";
import { ResetLink } from "./reset-link";

export default async function Officer({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const officer = await requireOfficer();
  const search = String((await searchParams).q ?? "").trim();
  const [runs, users] = await Promise.all([listRuns(), listUsers(search)]);
  return (
    <div className="stack">
      <h1>Officer tools</h1>

      <section className="panel">
        <h2>Runs</h2>
        {runs.length === 0 && <p>No runs yet.</p>}
        <table>
          <tbody>
            {runs.map((run) => (
              <tr key={run.id}>
                <td>{run.date}<br />{run.title}</td>
                <td>
                  <form action={setDistanceAction} className="row">
                    <input type="hidden" name="runId" value={run.id} />
                    <input name="distanceMi" type="number" step="0.1" min="0" max="100" defaultValue={run.distanceMi ?? ""} aria-label={`Miles for ${run.title}`} style={{ width: "5rem" }} required />
                    <button className="button outline">Save</button>
                  </form>
                  <a href={`/officer/waivers/${run.id}`} target="_blank">Waivers (PDF)</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel stack" id="members">
        <h2>Members</h2>
        <form action="/officer#members" className="row">
          <input name="q" type="search" placeholder="Search name or email" aria-label="Search members by name or email" defaultValue={search} />
          <button className="button outline">Search</button>
        </form>
        {users.length === 0 && <p>No members found.</p>}
        <table>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={{ overflowWrap: "anywhere" }}><strong style={{ fontSize: "1.25rem" }}>{user.name}</strong><br />{user.email}</td>
                <td>
                  <form action={updateMemberAction} className="row">
                    <input type="hidden" name="userId" value={user.id} />
                    <select name="status" defaultValue={user.status} aria-label={`Status for ${user.name}`}>
                      <option value="active">Active</option>
                      <option value="alumni">Alumni</option>
                    </select>
                    {user.id === officer.id ? (
                      <input type="hidden" name="role" value="officer" />
                    ) : (
                      <select name="role" defaultValue={user.role} aria-label={`Role for ${user.name}`}>
                        <option value="member">Member</option>
                        <option value="officer">Officer</option>
                      </select>
                    )}
                    <button className="button outline">Save</button>
                  </form>
                  <ResetLink userId={user.id} name={user.name} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
