// File download: src/app/notes/export/route.ts
// Only for files or outside callers. Pages and forms do not need a route.

import { requireUser } from "@/lib/session";
import { listNotes } from "@/lib/store";

export async function GET() {
  const user = await requireUser();
  const notes = await listNotes(user.id);
  return new Response(notes.map((note) => note.text).join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": 'attachment; filename="notes.txt"',
      "Cache-Control": "private, no-store",
    },
  });
}
