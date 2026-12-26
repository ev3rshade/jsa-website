import { ResetForm } from "./reset-form";

export default async function Reset({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return (
    <div className="stack">
      <h1>Set a new password</h1>
      <ResetForm token={token} />
    </div>
  );
}
