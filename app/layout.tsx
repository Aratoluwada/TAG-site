import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/figtree";

import "@/styles/globals.css";
import { MotionProvider } from "@/components/motion-provider";
import { PageTransitions } from "@/components/page-link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/data/site";

const title = "TAG Studio | Websites and web platforms";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | TAG Studio" },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title, description: site.description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0c0a10" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Clash Display, served by its maker's font library. Weights 600 and 700 only. */}
        <link crossOrigin="" href="https://cdn.fontshare.com" rel="preconnect" />
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@600,700&display=swap" precedence="default" rel="stylesheet" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <MotionProvider>
          <PageTransitions>
            <SiteHeader />
            {children}
            <SiteFooter />
          </PageTransitions>
        </MotionProvider>
      </body>
    </html>
  );
}
