import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { HeaderNavigation } from "@/components/organisms/HeaderNavigation";
import { Footer } from "@/components/organisms/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pangasinan Heritage Digital Showcase",
  description:
    "Explore the Hundred Islands, Cape Bolinao Lighthouse, Balungao Hot Spring, and the natural and cultural heritage of Pangasinan, Philippines.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex flex-col min-h-screen">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded">
          Skip to main content
        </a>
        <HeaderNavigation />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}