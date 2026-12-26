import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { getTodaysActivity, hasSigned, today } from "@/lib/store";
import { waiverText } from "@/lib/waiver-text";
import { WaiverForm } from "./waiver-form";

export default async function Waiver() {
  const user = await requireUser();
  const activity = await getTodaysActivity();
  if (!activity || (await hasSigned(user.id, activity))) redirect("/card");
  const date = today();
  return (
    <div className="stack">
      <h1>Sign today's waiver</h1>
      <section className="card">
        <h2>Waiver, Release and Hold Harmless Agreement</h2>
        {waiverText({ activity, date }).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>
      <WaiverForm activity={activity} date={date} name={user.name} />
    </div>
  );
}
