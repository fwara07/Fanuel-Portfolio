import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fanuelwara.vercel.app"),
  title: "Fanuel Wara · Full-Stack Developer & Founder",
  description:
    "Full-stack software developer building production platforms across web, AI, and Web3. Built FacelessVidz to 10,000+ users and $19K+ ARR within 3 months of launch.",
  openGraph: {
    title: "Fanuel Wara · Full-Stack Developer & Founder",
    description:
      "Founder of FacelessVidz (10,000+ users, $19K+ ARR in 3 months). Full-stack software developer building production platforms across web, AI, and Web3. Based in Montreal.",
    url: "https://fanuelwara.vercel.app",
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
