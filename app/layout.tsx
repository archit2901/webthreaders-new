import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Web Threaders — We Thread the Digital Future",
    template: "%s | Web Threaders",
  },
  description:
    "Web Threaders is a global digital agency delivering exceptional websites, software solutions, mobile apps, and digital marketing strategies that drive growth.",
  keywords: [
    "web development",
    "digital agency",
    "software development",
    "app development",
    "digital marketing",
  ],
  openGraph: {
    title: "Web Threaders — We Thread the Digital Future",
    description:
      "A global digital agency. We build websites, software, apps, and marketing strategies that transform businesses.",
    type: "website",
    locale: "en_US",
    siteName: "Web Threaders",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${dmSans.variable}`}>
      <body className="font-[family-name:var(--font-dm-sans)] antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
