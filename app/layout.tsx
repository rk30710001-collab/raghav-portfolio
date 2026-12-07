
import type { Metadata, Viewport } from "next";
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
  title: "Raghav Singh | Full Stack Developer",
  description:
    "Raghav Singh is a Full Stack Developer and Computer Science Engineering student interested in web development, artificial intelligence and machine learning.",
  keywords: [
    "Raghav Singh",
    "Full Stack Developer",
    "Web Developer",
    "Next.js Developer",
    "AI Developer",
    "React Developer",
    "Python",
    "Java",
    "Portfolio",
  ],
  authors: [{ name: "Raghav Singh" }],
  verification: {
    google: "8J0BPKsLaWzxhDJGxhuhxmW0Ex8JXhZ5NYjObZlJS20",
  },
  openGraph: {
    title: "Raghav Singh | Full Stack Developer",
    description:
      "Explore my projects, technical skills and experience in software development and artificial intelligence.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080810",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
