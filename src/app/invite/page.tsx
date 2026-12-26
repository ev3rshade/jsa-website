import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { qrDataUrl, siteUrl } from "@/lib/site";
import { CopyLink } from "./copy-link";
import { ShareLink } from "./share-link";

export const dynamic = "force-dynamic";

export default async function Invite() {
  const joinUrl = await siteUrl("/join");
  return (
    <div className="stack">
      <div className="card stack" style={{ textAlign: "center" }}>
        <h1>Join Purdue JSA Run Club</h1>
        <div className="qr"><img src={await qrDataUrl(joinUrl)} alt={`QR code linking to ${joinUrl}`} /></div>
        <p>Scan with your phone camera to sign up.</p>
        <ShareLink url={joinUrl} />
        <CopyLink url={joinUrl} />
      </div>
      {/* A form, not a Link, so it loads in full: /join redirects members to their card, and a redirect during a Link navigation crashes React's dev profiling. */}
      <form action="/join" className="stack"><button className="button">Join the club</button></form>
      <Link className="button outline round" href="/" aria-label="Back" title="Back"><ArrowLeft size={26} aria-hidden="true" /></Link>
    </div>
  );
}
