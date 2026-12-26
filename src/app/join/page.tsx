import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/session";
import { JoinForm } from "@/components/join-form";

export default async function Join() {
  if (await currentUser()) redirect("/card");
  return (
    <div className="stack">
      <h1>Register for Run Club</h1>
      <Link href="/login">Already registered? Log in</Link>
      <h2>Step 1: Become a Purdue JSA Member</h2>
      <p>Purchase our membership card for $10 at one of our events.</p>
      <h2>Step 2: Create an account</h2>
      <JoinForm isNew>
        <p><small>We keep your name, email and the runs you check in to. Use your real name so officers can check you in.</small></p>
        <h2>Step 3: Know what checking in means</h2>
        <ul style={{ margin: 0 }}>
          <li>On the day of each run, you read and sign a Purdue liability waiver on this site. Your check-in QR code shows up on your card after you sign.</li>
          <li>When an officer scans your QR code, we record that you were there, and add the stamp and miles to your card.</li>
          <li>We keep your signed waivers, and officers can see them.</li>
        </ul>
        <label style={{ marginBottom: "1.5rem" }}><input type="checkbox" required style={{ minHeight: 0 }} /> I understand what checking in to a run means.</label>
      </JoinForm>
    </div>
  );
}
