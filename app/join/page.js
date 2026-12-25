import { redirect } from "next/navigation";
import { currentUser } from "@/lib/session";
import { GoogleButton } from "./google-button";

export default async function Join({ searchParams }) {
  if (await currentUser()) redirect("/card");
  const { error } = await searchParams;
  return (
    <div className="stack">
      <h1>Join the club</h1>
      <p>Sign in with Google to get your member card, or to get back to it.</p>
      {error && <p className="panel" role="alert">Google sign-in didn't work. Please try again.</p>}
      <GoogleButton />
      <p><small>We keep your Google name, email and photo, plus the runs you check in to.</small></p>
    </div>
  );
}
