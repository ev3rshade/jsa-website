import { INSTAGRAM_URL, STRAVA_URL } from "@/lib/site";

export default function About() {
  return (
    <div className="stack">
      <h1>About Purdue JSA</h1>
      <p>The Purdue Japan Student Association brings together students who love Japanese culture. Run Club is our weekly group run: all paces, all levels, and stretching together after.</p>
      <h2>Officers</h2>
      <p>Coming soon.</p>
      <a className="button outline" href={INSTAGRAM_URL}>Follow us on Instagram</a>
      <a className="button outline" href={STRAVA_URL}>Join our Strava Club</a>
    </div>
  );
}
