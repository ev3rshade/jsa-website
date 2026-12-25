export default function Join() {
  return (
    <div className="stack">
      <h1>Join the club</h1>
      <p>Sign in once, set your name and photo, and your member card is ready.</p>
      {/* shortcut: buttons are inert until Auth.js (Google + email magic link) is wired up. */}
      <button className="button" disabled>Continue with Google</button>
      <button className="button outline" disabled>Email me a sign-in link</button>
      <p><small>Sign-in is not built yet in this prototype. Try the demo <a href="/card">member card</a>.</small></p>
    </div>
  );
}
