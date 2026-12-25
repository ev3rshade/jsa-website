import { redirect } from "next/navigation";
import { currentUser } from "@/lib/session";
import { JoinForm } from "./join-form";

export default async function Join({ searchParams }) {
  if (await currentUser()) redirect("/card");
  const startNew = !("signin" in (await searchParams));
  return (
    <div className="stack">
      <h1>Join the club</h1>
      <p>Create an account to get your member card, or sign in to get back to it.</p>
      <JoinForm startNew={startNew} />
      <p><small>We keep your name, email and the runs you check in to. Use your real name so officers can check you in.</small></p>
    </div>
  );
}
