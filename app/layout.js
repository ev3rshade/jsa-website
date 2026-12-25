import Link from "next/link";
import { CalendarDays, House, IdCard, Info, PersonStanding } from "lucide-react";
import { Potta_One, Zen_Maru_Gothic } from "next/font/google";
import { AuthButton } from "./auth-button";
import "./globals.css";

export const metadata = { title: "JSA Run Club", description: "Purdue Japan Student Association Run Club" };
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#BC002D" };

const display = Potta_One({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = Zen_Maru_Gothic({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-body" });

const TABS = [
  ["/", "Home", House],
  ["/calendar", "Calendar", CalendarDays],
  ["/card", "My card", IdCard],
  ["/stretches", "Stretches", PersonStanding],
  ["/about", "About", Info],
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <header className="topbar">
          <Link href="/">JSA Run Club</Link>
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
