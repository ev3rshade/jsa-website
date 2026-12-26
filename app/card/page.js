import Link from "next/link";
import { getTodaysActivity, hasSigned, stampsFor, totalMiles } from "@/lib/store";
import { requireUser } from "@/lib/session";
import { qrDataUrl, siteUrl } from "@/lib/site";
import { CardMenu } from "./card-menu";
import { StampsDialog } from "./stamps-dialog";

export default async function Card() {
  const user = await requireUser();
  const stamps = await stampsFor(user.id);
  const activity = await getTodaysActivity();
  const signed = Boolean(activity) && (await hasSigned(user.id, activity));
  const checkinUrl = await siteUrl(`/checkin/${user.checkinToken}`);

  return (
    <div className="member">
      <section className="card">
        <div className="who">
          <div className="avatar"><img src="/shiba.svg" alt="" style={{ background: "var(--red)" }} /></div>
          <div>
            <h1>{user.name}</h1>
            <div>{user.status === "alumni" ? "Alumni" : "Active member"}</div>
            <div>{user.duesPaidSemester ? `Dues paid · ${user.duesPaidSemester}` : "Dues not paid"}</div>
          </div>
          <CardMenu />
        </div>
        <div><strong className="miles">{totalMiles(stamps).toFixed(1)} mi</strong> club mileage · {stamps.length} runs</div>
        {signed ? (
          <div className="qr"><img src={await qrDataUrl(checkinUrl)} alt="Your check-in QR code. Show it to an officer at a run." /></div>
        ) : activity ? (
          <div className="stack">
            <p>Today: <strong>{activity}</strong>. Sign the waiver to get your check-in QR code.</p>
            <Link className="button outline" href="/waiver">Sign today's waiver</Link>
          </div>
        ) : (
          <p>No run today. Your check-in QR code shows up here on run days, after you sign the waiver.</p>
        )}
        <StampsDialog>
          {stamps.length === 0 ? (
            <p>No stamps yet. Come to a run and show your QR to an officer.</p>
          ) : (
            <ul className="stamps">
              {stamps.map((run) => (
                <li key={run.id} className="stamp">
                  <div>
                    <img src="/shiba.svg" alt="" style={{ background: "var(--red)", borderRadius: "50%" }} />
                    <div>{run.title}</div>
                    <div>{run.date}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </StampsDialog>
      </section>
      {user.role === "officer" && <Link className="button outline" href="/officer">Officer tools</Link>}
    </div>
  );
}
