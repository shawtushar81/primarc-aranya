import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { ACTIVE_PROJECT } from "@/config";
import { AppShellChrome } from "@/components/AppShellChrome";
import { LeadModalProvider } from "@/components/LeadModalContext";
import "./globals.css";

const { project, siteConfig, theme } = ACTIVE_PROJECT;

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${project.name} | ${project.address.locality}, ${project.address.city} | WBRERA Verified Guide`,
    template: `%s | ${project.name}`,
  },
  description: `${project.name} (also searched as ${project.alternateSpelling}) by ${project.developer} at ${project.address.fullAddress}. ${project.elevation}, ${project.totalUnits} apartments. WBRERA: ${project.wbreraNumber}.`,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: project.name,
    url: siteConfig.domain,
    title: `${project.name} | ${project.address.locality}, ${project.address.city}`,
    description: `${project.name} (${project.alternateSpelling}) — ${project.address.fullAddress}. ${project.wbreraNumber}.`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${project.name} (${project.alternateSpelling}) — ${project.wbreraNumber}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${project.name} | ${project.address.locality}, ${project.address.city}`,
    description: `${project.elevation} | ${project.totalUnits} Units | ${project.expectedPossession} Possession • ${project.wbreraNumber}`,
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const ga4Id = siteConfig.ga4MeasurementId;
  const pixelId = siteConfig.metaPixelId;

  const themeVars = {
    "--color-brand-primary": theme.primary,
    "--color-brand-primary-deep": theme.primaryDeep,
    "--color-brand-primary-soft": theme.primarySoft,
    "--color-brand-surface": theme.surface,
    "--color-brand-surface-dark": theme.surfaceDark,
    "--color-brand-accent": theme.accent,
    "--color-brand-accent-light": theme.accentLight,
    "--color-brand-ink": theme.ink,
    "--color-brand-ink-muted": theme.inkMuted,
  } as React.CSSProperties;

  return (
    <html
      lang="en-IN"
      style={themeVars}
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-limestone text-charcoal antialiased">
        {ga4Id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4Id}');`}
            </Script>
          </>
        )}
        {pixelId && (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}
          </Script>
        )}
        <LeadModalProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-champagne focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-forest-deep"
          >
            Skip to main content
          </a>
          <AppShellChrome>{children}</AppShellChrome>
        </LeadModalProvider>
      </body>
    </html>
  );
}
