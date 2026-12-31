import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ananay Chaudhry — AI Engineer & Builder",
  description:
    "Junior AI engineer building practical LLM applications, thoughtful software, and experiments worth sharing. Explore Sentinel AI Trust Gateway, SentimentScope, and more.",
  authors: [{ name: "Ananay Chaudhry" }],
  openGraph: {
    title: "Ananay Chaudhry — AI Engineer & Builder",
    description:
      "Practical AI. Thoughtful engineering. A selection of projects, experience, and things built out of curiosity.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#101210",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
