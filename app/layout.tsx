import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "NuVioLabs – Links",
  description: "Alle wichtigen Links von NuVioLabs auf einen Blick.",
  openGraph: {
    title: "NuVioLabs – Links",
    description: "Alle wichtigen Links von NuVioLabs auf einen Blick.",
    url: "https://links.nuviolabs.de",
    siteName: "NuVioLabs",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
