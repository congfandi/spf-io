import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "spf.io — All-in-one AI Translation & Accessibility Platform",
  description:
    "Make your events, content, and conversations accessible and multilingual. AI captions & voice translation, video subtitles, document translation all in one platform.",
  keywords: [
    "AI translation",
    "multilingual events",
    "live captions",
    "accessibility",
    "interpretation",
  ],
  openGraph: {
    title: "spf.io — All-in-one AI Translation & Accessibility Platform",
    description:
      "Make your events accessible and multilingual with AI-powered captions, voice translation, and document translation.",
    url: "https://www.spf.io",
    siteName: "spf.io",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@spfiotranslate",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
