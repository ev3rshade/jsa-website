"use client";
import { useState } from "react";
import { ConfirmStamp } from "@/components/confirm-stamp";

export function CheckinConfirm({ token }: { token: string }) {
  const [message, setMessage] = useState<string | null>(null);
  return message ? <p className="panel">{message}</p> : <ConfirmStamp token={token} onDone={setMessage} />;
}
