import type { Metadata, Viewport } from "next";
import { Manrope, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServiceWorker } from "@/components/ServiceWorker";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  metadataBase: new URL("https://rosie-builds.github.io/nabd-health"),
  title: {
    default: "Nabd — Egypt's healthcare talent network",
    template: "%s · Nabd",
  },
  description:
    "Search doctors and nurses across Egypt, explore hospitals and clinics, and hire healthcare talent. A demo directory built with Next.js.",
  manifest: `${base}/manifest.webmanifest`,
  applicationName: "Nabd",
  appleWebApp: {
    capable: true,
    title: "Nabd",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: `${base}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
      { url: `${base}/icons/icon-512.png`, sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: `${base}/icons/apple-touch-icon.png`, sizes: "180x180" }],
  },
  openGraph: {
    title: "Nabd — Egypt's healthcare talent network",
    description:
      "A directory and hiring platform for Egyptian healthcare. Demo project built with Next.js.",
    type: "website",
    locale: "en_EG",
    images: [`${base}/img/hero.jpg`],
  },
};

export const viewport: Viewport = {
  themeColor: "#0e3b36",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${manrope.variable} ${plexArabic.variable}`}>
      <body>
        <LanguageProvider>
          <a className="skip-link" href="#main">
            Skip to content · تخطى إلى المحتوى
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ServiceWorker />
        </LanguageProvider>
      </body>
    </html>
  );
}
