import type { Run } from "@/lib/store";

export function Stamp({ run }: { run: Run }) {
  return (
    <div>
      <img src="/shiba.svg" alt="" style={{ background: "var(--red)", borderRadius: "50%" }} />
      <div>{run.title}</div>
      <div>{run.date}</div>
    </div>
  );
}
