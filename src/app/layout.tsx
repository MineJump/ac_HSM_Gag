import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SITE_URL } from "@/lib/constants";
import "./globals.css";

// TODO: Falls Academy Consult eine eigene/lizenzierte CI-Schrift nutzt,
// hier durch next/font/local ersetzen. Inter ist ein neutraler Platzhalter.
const acSans = Inter({
  subsets: ["latin"],
  variable: "--font-ac-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${acSans.variable} bg-gray-100 font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
