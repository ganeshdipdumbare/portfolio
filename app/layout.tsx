import type { Metadata } from "next";
import { Syne, Space_Mono, Pixelify_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "./components/sections/Header";
import { Analytics } from "@vercel/analytics/next";
import { siteName, siteUrl } from "./lib/site";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const pixelifySans = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const title = "Ganeshdip Dumbare | Senior Software Engineer";
const description =
  "Portfolio of Ganeshdip Dumbare, Senior Software Engineer specializing in Backend Development, Golang, and Cloud Computing.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Ganeshdip Dumbare",
    "Senior Software Engineer",
    "Backend Development",
    "Golang",
    "Cloud Computing",
    "Portfolio",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${syne.variable} ${spaceMono.variable} ${pixelifySans.variable} antialiased bg-background text-midground min-h-screen font-mono uppercase`}
      >
        <Header />
        <main>
          {children}
        </main>
        <Analytics />
      </body>
    </html>
  );
}


