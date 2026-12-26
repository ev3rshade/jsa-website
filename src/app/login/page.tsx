import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/session";
import { JoinForm } from "@/components/join-form";

export default async function Login() {
  if (await currentUser()) redirect("/card");
  return (
    <div className="stack">
      <h1>Log in</h1>
      <JoinForm isNew={false} />
      <p><Link href="/join">Not registered? Click here to join</Link></p>
    </div>
  );
}
