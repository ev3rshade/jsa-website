import { requireOfficer } from "@/lib/session";
import { CheckinConfirm } from "./checkin-confirm";

// Opened when an officer scans a member QR with the phone's own camera app.
export default async function Checkin({ params }: { params: Promise<{ token: string }> }) {
  await requireOfficer();
  const { token } = await params;
  return (
    <>
      <h1>Check in</h1>
      <CheckinConfirm token={token} />
    </>
  );
}
