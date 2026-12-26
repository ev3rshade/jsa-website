import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { CalendarDays, House, Info, PersonStanding } from "lucide-react";
import { Potta_One, Zen_Maru_Gothic } from "next/font/google";
import { AuthButton } from "./auth-button";
import "./globals.css";

export const metadata: Metadata = { title: "Purdue JSA Run Club", description: "Purdue Japan Student Association Run Club" };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#BC002D" };

const display = Potta_One({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = Zen_Maru_Gothic({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-body" });

const TABS = [
  ["/", "Home", House],
  ["/calendar", "Calendar", CalendarDays],
  ["/stretches", "Stretches", PersonStanding],
  ["/about", "About", Info],
] as const;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <header className="topbar">
          <Link href="/">Purdue JSA Run Club</Link>
          <AuthButton />
        </header>
        <main>{children}</main>
        <nav className="tabs" aria-label="Main">
          {TABS.map(([href, label, Icon]) => (
            <Link key={href} href={href} aria-label={label} title={label}>
              <Icon size={26} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </body>
    </html>
  );
}
