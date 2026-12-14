import type { Metadata } from "next";
import { DM_Mono, Space_Grotesk } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhaimin Ardhi — Developer & Creative Engineer",
  description: "Portfolio of Muhaimin Ardhi: selected projects, engineering principles, and interactive design studio.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${spaceGrotesk.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
