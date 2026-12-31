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

const instrumentSerif = localFont({
  src: [
    { path: "./fonts/instrument-serif.ttf", weight: "400", style: "normal" },
    {
      path: "./fonts/instrument-serif-italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-editorial",
  display: "swap",
});

const themeScript = `(function(){var t;try{t=localStorage.getItem('portfolio-theme');}catch(e){}if(t!=='light'&&t!=='dark')t=window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'#191b1b':'#f5f2eb');})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://ananay.me"),
  title: "Ananay Chaudhry | AI Engineer, Backend & Automation",
  description:
    "AI engineer working with Python, Linux, backend systems, and automation. Projects include Sentinel AI Trust Gateway, ZelTrail, and SentimentScope.",
  authors: [{ name: "Ananay Chaudhry" }],
  openGraph: {
    title: "Ananay Chaudhry | AI Engineer, Backend & Automation",
    description:
      "Selected projects, work experience, and notes from an AI engineer who likes computers and figuring things out.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#191b1b",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script
          id="theme-initializer"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
