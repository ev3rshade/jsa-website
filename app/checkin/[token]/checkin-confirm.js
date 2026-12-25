"use client";
import { useState } from "react";
import { ConfirmStamp } from "@/app/officer/confirm-stamp";

export function CheckinConfirm({ token }) {
  const [message, setMessage] = useState(null);
  return message ? <p className="panel">{message}</p> : <ConfirmStamp token={token} onDone={setMessage} />;
}
