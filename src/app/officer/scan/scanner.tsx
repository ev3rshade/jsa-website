"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import QrScanner from "qr-scanner";
import { ConfirmStamp } from "@/components/confirm-stamp";

const TOAST_MS = 2500;

export function Scanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const scannerRef = useRef<QrScanner>(null);
  const [token, setToken] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const showCameraError = (err: unknown) => setError(`Camera unavailable: ${String(err)}`);

  useEffect(() => {
    const scanner = new QrScanner(
      videoRef.current!,
      ({ data }) => {
        const match = data.match(/\/checkin\/([0-9a-f]+)$/);
        if (!match) return;
        scanner.stop();
        setToken(match[1]);
      },
      { highlightScanRegion: true, returnDetailedScanResult: true },
    );
    scannerRef.current = scanner;
    scanner.start().catch(showCameraError);
    return () => scanner.destroy();
  }, []);

  function finish(message: string) {
    setToken(null);
    setToast(message);
    setTimeout(() => setToast(null), TOAST_MS);
    scannerRef.current!.start().catch(showCameraError);
  }

  return (
    <div className="stack scanner">
      <h1>Scan member cards</h1>
      {toast && <div className="toast" role="status">{toast}</div>}
      {error && <p className="panel">{error}</p>}
      <video ref={videoRef} hidden={Boolean(token)} />
      {token && <ConfirmStamp token={token} onDone={finish} />}
      <Link className="button round" href="/calendar" aria-label="Close scanner" title="Close scanner"><X size={28} aria-hidden="true" /></Link>
    </div>
  );
}
