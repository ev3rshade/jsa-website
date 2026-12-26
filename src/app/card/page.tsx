import Link from "next/link";
import { getTodaysActivity, hasSigned, stampsFor, totalMiles } from "@/lib/store";
import { requireUser } from "@/lib/session";
import { cardName, publicHandles, slotRuns } from "@/lib/profile";
import { qrDataUrl, siteUrl } from "@/lib/site";
import { CardMenu } from "./card-menu";
import { EditProfile } from "./edit-profile";
import { Stamp } from "./stamp";
import { StampSlots } from "./stamp-slots";
import { StampsDialog } from "./stamps-dialog";

export default async function Card({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser();
  if ("edit" in (await searchParams)) {
    const { name, displayName, strava, stravaPublic, instagram, instagramPublic } = user;
    return (
      <div className="member">
        <section className="card">
          <EditProfile {...{ name, displayName, strava, stravaPublic, instagram, instagramPublic }} />
        </section>
      </div>
    );
  }
  const stamps = await stampsFor(user.id);
  const activity = await getTodaysActivity();
  const signed = activity ? await hasSigned(user.id, activity) : false;
  const checkinUrl = await siteUrl(`/checkin/${user.checkinToken}`);

  return (
    <div className="member">
      <section className="card">
        <div className="who">
          <div className="avatar"><img src="/shiba.svg" alt="" style={{ background: "var(--red)" }} /></div>
          <div>
            <h1>{cardName(user)}</h1>
            <div>{user.status === "alumni" ? "Alumni" : "Active member"}</div>
            <div>{user.duesPaidSemester ? `Dues paid · ${user.duesPaidSemester}` : "Dues not paid"}</div>
            {publicHandles(user).map((handle) => <div key={handle} style={{ overflowWrap: "anywhere" }}>{handle}</div>)}
          </div>
          {/* The key drops the menu's saved share picture when the stamps on it change. */}
          <CardMenu key={user.stampSlots.join()} />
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
        <StampSlots slots={slotRuns(user, stamps)} stamps={stamps} />
        <StampsDialog>
          {stamps.length === 0 ? (
            <p>No stamps yet. Come to a run and show your QR to an officer.</p>
          ) : (
            <ul className="stamps">
              {stamps.map((run) => (
                <li key={run.id} className="stamp"><Stamp run={run} /></li>
              ))}
            </ul>
          )}
        </StampsDialog>
      </section>
    </div>
  );
}
