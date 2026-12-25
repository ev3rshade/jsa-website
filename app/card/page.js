import Link from "next/link";
import { stampsFor, totalMiles } from "@/lib/store";
import { requireUser } from "@/lib/session";
import { qrDataUrl, siteUrl } from "@/lib/site";
import { SignOut } from "./sign-out";

export default async function Card() {
  const user = await requireUser();
  const stamps = await stampsFor(user.id);
  const checkinUrl = await siteUrl(`/checkin/${user.checkinToken}`);

  return (
    <div className="stack">
      <section className="card">
        <div className="who">
          <div className="avatar"><img src={user.image ?? "/shiba.svg"} alt="" referrerPolicy="no-referrer" style={{ background: "var(--red)" }} /></div>
          <div>
            <h1>{user.name}</h1>
            <div>{user.status === "alumni" ? "Alumni" : "Active member"}</div>
            <div>{user.duesPaidSemester ? `Dues paid · ${user.duesPaidSemester}` : "Dues not paid"}</div>
          </div>
        </div>
        <p style={{ fontSize: "2rem", fontWeight: 800, margin: "1rem 0 0" }}>{totalMiles(stamps).toFixed(1)} mi</p>
        <div>club mileage · {stamps.length} runs</div>
        <div className="qr"><img src={await qrDataUrl(checkinUrl)} alt="Your check-in QR code. Show it to an officer at a run." /></div>
      </section>

      <h2>Stamp collection</h2>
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
      {user.role === "officer" && <Link className="button outline" href="/officer">Officer tools</Link>}
      <SignOut />
    </div>
  );
}
