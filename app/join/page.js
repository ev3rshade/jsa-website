import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/session";
import { JoinForm } from "./join-form";

export default async function Join() {
  if (await currentUser()) redirect("/card");
  return (
    <div className="stack">
      <h1>Register for Run Club</h1>
      <Link href="/login">Already registered? Log in</Link>
      <h2>Step 1: Become a JSA Member</h2>
      <p>Purchase our membership card for $10 at one of our events.</p>
      <h2>Step 2: Create an account</h2>
      <JoinForm isNew>
        <p><small>We keep your name, email and the runs you check in to. Use your real name so officers can check you in.</small></p>
      </JoinForm>
    </div>
  );
}
