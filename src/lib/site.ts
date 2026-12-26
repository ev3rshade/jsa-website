import { headers } from "next/headers";
import QRCode from "qrcode";

export const INSTAGRAM_URL = "https://www.instagram.com/purduejsa";
export const STRAVA_URL = "https://strava.app.link/meFCuu6Ja9b";

export async function siteUrl(path: string) {
  const h = await headers();
  return `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}${path}`;
}

export const qrDataUrl = (text: string) => QRCode.toDataURL(text, { margin: 1, width: 440, color: { dark: "#BC002D", light: "#ffffff" } });

export const formatEventTime = (startsAt: string) =>
  new Date(startsAt).toLocaleString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
