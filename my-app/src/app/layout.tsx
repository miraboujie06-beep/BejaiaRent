import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getLocaleDirection } from "@/i18n/config";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { AuthProvider } from "@/components/providers/auth-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { cn } from "@/lib/utils";
import "./globals.css";

// ============================================
// Layout principal de l'application
// ============================================

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BejaiaRent.dz - Location d'appartements et voitures à Béjaïa",
    template: "%s | BejaiaRent.dz",
  },
  description:
    "Louez un appartement ou une voiture à Béjaïa en 2 clics. Paiement local facile : CCP, BaridiMob, WhatsApp ou carte.",
  keywords: [
    "location",
    "appartement",
    "voiture",
    "Béjaïa",
    "Algérie",
    "CCP",
    "BaridiMob",
    "tourisme",
    "Kabylie",
  ],
  authors: [{ name: "BejaiaRent.dz" }],
  creator: "BejaiaRent.dz",
  publisher: "BejaiaRent.dz",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://bejiarent.dz"),
  alternates: {
    canonical: "/",
    languages: {
      fr: "/fr",
      ar: "/ar",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_DZ",
    alternateLocale: ["ar_DZ"],
    url: "https://bejiarent.dz",
    siteName: "BejaiaRent.dz",
    title: "BejaiaRent.dz - Location d'appartements et voitures à Béjaïa",
    description:
      "Louez un appartement ou une voiture à Béjaïa en 2 clics. Paiement local facile.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BejaiaRent.dz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BejaiaRent.dz - Location à Béjaïa",
    description: "Louez appartement ou voiture à Béjaïa en 2 clics",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#16a34a" },
    { media: "(prefers-color-scheme: dark)", color: "#15803d" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export default async function RootLayout({
  children,
  params: { locale },
}: RootLayoutProps) {
  // Vérifier que la locale est valide
  if (!["fr", "ar"].includes(locale)) {
    notFound();
  }

  // Charger les messages de traduction
  const messages = await getMessages();
  const direction = getLocaleDirection(locale as "fr" | "ar");

  return (
    <html
      lang={locale}
      dir={direction}
      suppressHydrationWarning
      className={cn(
        inter.variable,
        notoArabic.variable,
        "scroll-smooth antialiased"
      )}
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="BejaiaRent" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="application-name" content="BejaiaRent" />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans text-foreground",
          direction === "rtl" && "font-arabic"
        )}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange={false}
          >
            <AuthProvider>
              <QueryProvider>
                <div className="relative flex min-h-screen flex-col">
                  <Navbar />
                  <main className="flex-1">{children}</main>
                  <Footer />
                </div>
                <Toaster
                  position={direction === "rtl" ? "top-left" : "top-right"}
                  richColors
                  closeButton
                  toastOptions={{
                    style: {
                      direction: direction,
                    },
                  }}
                />
              </QueryProvider>
            </AuthProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
