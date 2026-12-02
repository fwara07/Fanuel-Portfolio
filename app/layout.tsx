import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const SITE_URL = "https://fwara07.github.io/Fanuel-Portfolio/";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Fanuel Wara · Full-Stack Developer & Founder",
  description:
    "Full-stack developer and founder in Montreal. Built FacelessVidz to 10,000+ users, SnapBuff to nearly 1,000, and won 1st place at HackDecouverte.",
  openGraph: {
    title: "Fanuel Wara · Full-Stack Developer & Founder",
    description:
      "Founder of FacelessVidz (10,000+ users) and SnapBuff. HackDecouverte 1st place. Full-stack developer across web, AI, and Web3, based in Montreal.",
    url: SITE_URL,
    siteName: "Fanuel Wara",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks that JS runs, so scroll reveals never hide content without it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${instrumentSerif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
