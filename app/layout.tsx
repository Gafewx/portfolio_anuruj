import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anuruj Sudsakorn — Full Stack Developer",
  description:
    "Portfolio of Anuruj Sudsakorn, a full stack developer building fast, accessible, and beautifully crafted web applications with Next.js, React, NestJS, and TypeScript.",
  keywords: [
    "full stack developer",
    "frontend engineer",
    "Next.js developer",
    "React developer",
    "NestJS",
    "TypeScript",
    "portfolio",
    "web development",
    "Bangkok",
    "Thailand",
  ],
  authors: [{ name: "Anuruj Sudsakorn" }],
  openGraph: {
    title: "Anuruj Sudsakorn — Full Stack Developer",
    description:
      "Portfolio of Anuruj Sudsakorn, a full stack developer building fast, accessible web experiences.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anuruj Sudsakorn — Full Stack Developer",
    description:
      "Portfolio of Anuruj Sudsakorn, a full stack developer building fast, accessible web experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full bg-zinc-950 text-zinc-100">
        {/* Scroll progress bar — sits above the fixed navbar (z-60) */}
        <ScrollProgress />
        {children}
        {/* Floating back-to-top button */}
        <BackToTop />
      </body>
    </html>
  );
}
