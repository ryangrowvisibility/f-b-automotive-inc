import type { Metadata } from "next";
import { JetBrains_Mono, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const plex = IBM_Plex_Mono({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "F & B Automotive · BBB A+ Auto Repair in Fresno · Since 2004",
  description:
    "F&B Automotive on Sunnyside Ave — 22 years serving Fresno and Clovis. BBB Accredited A+ since 2014, 5 stars across 48 verified CARFAX reviews. Engine, transmission, brakes, AC, electrical, diagnostics.",
  openGraph: {
    title: "F & B Automotive — Fresno's BBB A+ Auto Shop",
    description:
      "Honest auto repair in Fresno since 2004. BBB A+ accredited, 5★ across 48 verified reviews.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${jetbrains.variable} ${hanken.variable} ${plex.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col bg-bg text-bone fb-grain">
        {children}
      </body>
    </html>
  );
}
