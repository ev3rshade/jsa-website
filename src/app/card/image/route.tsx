import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { ImageResponse } from "next/og";
import { cardName, publicHandles, slotRuns } from "@/lib/profile";
import { currentUser } from "@/lib/session";
import { siteUrl } from "@/lib/site";
import { stampsFor, totalMiles } from "@/lib/store";

const font = await readFile(join(process.cwd(), "assets/PottaOne-Regular.ttf"));
const shiba = `data:image/svg+xml;base64,${await readFile(join(process.cwd(), "public/shiba.svg"), "base64")}`;

const RED = "#BC002D";
const column: CSSProperties = { display: "flex", flexDirection: "column", alignItems: "center" };

// Posted publicly, so it leaves out the check-in QR and dues status.
export async function GET() {
  const user = await currentUser();
  if (!user) return new Response("Sign in first", { status: 401 });
  const stamps = await stampsFor(user.id);
  const name = cardName(user);
  const handles = publicHandles(user);
  const chosen = slotRuns(user, stamps).filter((run) => run !== undefined);
  const shown = chosen.length > 0 ? chosen : stamps.slice(0, 3);
  const { host } = new URL(await siteUrl("/"));

  return new ImageResponse(
    (
      <div style={{ ...column, width: "100%", height: "100%", padding: 60, background: RED, color: "#fff", fontFamily: "Potta One" }}>
        <div style={{ ...column, flex: 1, width: "100%", justifyContent: "space-between", padding: 60, borderRadius: 48, background: "#fff", color: RED }}>
          <div style={{ display: "flex", fontSize: 48 }}>Purdue JSA Run Club</div>
          <img alt="" src={shiba} width={220} height={220} style={{ background: RED, borderRadius: 110 }} />
          <div style={{ display: "block", lineClamp: 3, maxWidth: 840, fontSize: name.length > 20 ? 56 : 76, lineHeight: 1.2, textAlign: "center", wordBreak: "break-word" }}>{name}</div>
          {handles.length > 0 && (
            <div style={column}>
              {handles.map((handle) => <div key={handle} style={{ display: "block", lineClamp: 1, maxWidth: 840, fontSize: 34, wordBreak: "break-all" }}>{handle}</div>)}
            </div>
          )}
          <div style={column}>
            <div style={{ display: "flex", fontSize: 130, lineHeight: 1.1 }}>{`${totalMiles(stamps).toFixed(1)} mi`}</div>
            <div style={{ display: "flex", fontSize: 40 }}>{`${stamps.length} ${stamps.length === 1 ? "run" : "runs"}`}</div>
          </div>
          {shown.length > 0 && (
            <div style={{ display: "flex", gap: 30 }}>
              {shown.map((run) => (
                <div key={run.id} style={{ ...column, justifyContent: "center", width: 240, height: 240, padding: 24, border: `6px dashed ${RED}`, borderRadius: 120, fontSize: 24, textAlign: "center" }}>
                  <img alt="" src={shiba} width={70} height={70} style={{ background: RED, borderRadius: 35 }} />
                  <div style={{ display: "block", lineClamp: 2, maxWidth: 180, wordBreak: "break-word" }}>{run.title}</div>
                  <div style={{ display: "flex", fontSize: 20 }}>{run.date}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ display: "flex", marginTop: 30, fontSize: 36 }}>{host}</div>
      </div>
    ),
    {
      width: 1080,
      height: 1350,
      fonts: [{ name: "Potta One", data: font, weight: 400, style: "normal" }],
      // ImageResponse is publicly cached by default, which would hand one member's card to another.
      headers: { "Cache-Control": "private, no-store" },
    },
  );
}
