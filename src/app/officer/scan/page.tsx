import { requireOfficer } from "@/lib/session";
import { Scanner } from "./scanner";

export default async function Scan() {
  await requireOfficer();
  return <Scanner />;
}
