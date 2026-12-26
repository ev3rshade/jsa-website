import Link from "next/link";
import { requireUser } from "@/lib/session";
import { INSTAGRAM_URL, STRAVA_URL } from "@/lib/site";

// Shown once, right after registering.
export default async function Welcome() {
  await requireUser();
  return (
    <div className="stack">
      <h1>You're registered!</h1>
      <h2>Join our Instagram group chat</h2>
      <p>Accept the invite to our group chat for run updates.</p>
      <a className="button outline" href={INSTAGRAM_URL} target="_blank">Open Instagram</a>
      <h2>Join our Strava Club (optional)</h2>
      <a className="button outline" href={STRAVA_URL} target="_blank">Open Strava</a>
      <Link className="button" href="/card">Go to my profile</Link>
    </div>
  );
}
