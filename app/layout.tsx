import type { Metadata } from "next";
import Script from "next/script";
import { getSiteSettings } from "@/lib/content";
import "./globals.css";

const settings = getSiteSettings();
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hiyustudio.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${settings.brandName} — ${settings.tagline}`,
    template: `%s | ${settings.brandName}`,
  },
  description: settings.description,
  icons: {
    icon: "/images/hiyu-studio-logo.png",
    apple: "/images/hiyu-studio-logo.png",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: settings.brandName,
    images: [{ url: settings.defaultOgImage }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="vi" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] antialiased selection:bg-[#0F4C3A]/15 selection:text-[#0F4C3A]">
        {children}
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
