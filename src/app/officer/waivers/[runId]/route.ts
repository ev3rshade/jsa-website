import { requireOfficer } from "@/lib/session";
import { listRuns, listWaivers } from "@/lib/store";
import { buildWaivers } from "@/lib/waiver";

export async function GET(request: Request, { params }: { params: Promise<{ runId: string }> }) {
  await requireOfficer();
  const { runId } = await params;
  const run = (await listRuns()).find(({ id }) => id === Number(runId));
  if (!run) return new Response("Run not found", { status: 404 });
  const waivers = await listWaivers(run);
  if (waivers.length === 0) return new Response("No one has signed a waiver for this run.", { status: 404 });
  return new Response((await buildWaivers(waivers)) as Uint8Array<ArrayBuffer>, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="waivers-${run.date}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
