import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { HeaderNavigation } from "@/components/organisms/HeaderNavigation";
import { Footer } from "@/components/organisms/Footer";
import "./globals.css";

// Self-hosted Inter (variable, Latin subset, ~48 KB). Bundled with the site so no
// request goes to Google Fonts, which keeps first load fast on 3G/4G.
const inter = localFont({
  src: "./fonts/InterVariable-latin.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pangasinan Heritage Digital Showcase",
  description:
    "Explore the Hundred Islands, Cape Bolinao Lighthouse, Balungao Hot Spring, and the natural and cultural heritage of Pangasinan, Philippines.",
  applicationName: "Pangasinan Heritage Digital Showcase",
  keywords: [
    "Pangasinan",
    "Hundred Islands",
    "Cape Bolinao Lighthouse",
    "Balungao Hot Spring",
    "Philippine heritage",
    "Pangasinan tourism",
  ],
  openGraph: {
    type: "website",
    siteName: "Pangasinan Heritage Digital Showcase",
    title: "Pangasinan Heritage Digital Showcase",
    description:
      "Discover Pangasinan's iconic heritage sites: Hundred Islands, Cape Bolinao Lighthouse, and Balungao Hot Spring.",
    locale: "en_PH",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#164633",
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
