import { qrDataUrl, siteUrl } from "@/lib/site";
import { CopyLink } from "./copy-link";
import { ShareLink } from "./share-link";

export const dynamic = "force-dynamic";

export default async function Invite() {
  const joinUrl = await siteUrl("/join");
  return (
    <div className="card stack" style={{ textAlign: "center" }}>
      <h1>Join JSA Run Club</h1>
      <div className="qr"><img src={await qrDataUrl(joinUrl)} alt={`QR code linking to ${joinUrl}`} /></div>
      <p>Scan with your phone camera to sign up.</p>
      <ShareLink url={joinUrl} />
      <CopyLink url={joinUrl} />
    </div>
  );
}
