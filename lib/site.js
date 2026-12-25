import { headers } from "next/headers";
import QRCode from "qrcode";

// shortcut: placeholder handle, swap in the club's real Instagram before launch.
export const INSTAGRAM_URL = "https://www.instagram.com/";

export async function siteUrl(path) {
  const h = await headers();
  return `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}${path}`;
}

export const qrDataUrl = (text) => QRCode.toDataURL(text, { margin: 1, width: 440, color: { dark: "#BC002D", light: "#ffffff" } });

export const formatEventTime = (startsAt) =>
  new Date(startsAt).toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
