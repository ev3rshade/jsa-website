import Link from "next/link";
import { formatEventTime } from "@/lib/site";
import { listUpcomingEvents } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function Home() {
  // The landing page must still load when the database is down.
  const events = await listUpcomingEvents().catch((error) => {
    console.error(error);
    return [];
  });
  const nextRun = events.at(-1); // listed latest first
  return (
    <>
      <section className="hero">
        <img src="/shiba.svg" alt="" />
        <h1>Purdue JSA Run Club</h1>
        <p>Purdue Japan Student Association. Everyone runs, every pace welcome.</p>
        {/* Full load: /join redirects members to their card, and a redirect during a Link navigation crashes React's dev profiling. */}
        <a className="button" href="/join">Join the club</a>
      </section>
      <section className="panel stack">
        <h2>Next run</h2>
        {nextRun ? (
          <div className="card">
            <time dateTime={nextRun.startsAt}>{formatEventTime(nextRun.startsAt)}</time>
            <h3>{nextRun.title}</h3>
            <div>{nextRun.place}</div>
          </div>
        ) : (
          <p>Times and meeting spots are on the club calendar.</p>
        )}
        <Link className="button" href="/calendar">See the calendar</Link>
      </section>
      <section className="panel stack">
        <h2>Bring a friend</h2>
        <Link className="button outline" href="/invite">Show invitation card</Link>
      </section>
    </>
  );
}
