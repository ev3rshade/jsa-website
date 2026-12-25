import Link from "next/link";
import { INSTAGRAM_URL } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <img src="/shiba.svg" alt="" />
        <h1>JSA Run Club</h1>
        <p>Purdue Japan Student Association. Everyone runs, every pace welcome.</p>
        <Link className="button" href="/join">Join the club</Link>
      </section>
      <section className="panel stack">
        <h2>Next run</h2>
        <p>Times and meeting spots are on the club calendar.</p>
        <Link className="button" href="/calendar">See the calendar</Link>
      </section>
      <section className="panel stack">
        <h2>Bring a friend</h2>
        <Link className="button outline" href="/invite">Show invite QR</Link>
        <a className="button outline" href={INSTAGRAM_URL}>Instagram</a>
      </section>
    </>
  );
}
