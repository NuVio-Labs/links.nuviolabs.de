import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NuVio Labs – Links",
  description: "Alle wichtigen Links von NuVio Labs: Website, Projekte, Kontakt und Social Media.",
  openGraph: {
    title: "NuVio Labs – Links",
    description: "Alle wichtigen Links von NuVio Labs: Website, Projekte, Kontakt und Social Media.",
    url: "https://links.nuviolabs.de",
    siteName: "NuVioLabs",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          storageKey="nuvio-theme"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
