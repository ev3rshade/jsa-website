"use client";
import { useState } from "react";
import { ConfirmStamp } from "@/components/confirm-stamp";

export function CheckinConfirm({ token }) {
  const [message, setMessage] = useState(null);
  return message ? <p className="panel">{message}</p> : <ConfirmStamp token={token} onDone={setMessage} />;
}
