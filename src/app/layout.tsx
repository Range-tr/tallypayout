import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SellerWorkspaceProvider } from "@/components/SellerWorkspaceProvider";
import { SITE_CONFIG } from "@/config/site";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plex",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — 2027 US & UK E-Commerce Seller Fee & Profit Calculators`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Free, privacy-first 2027 US & UK marketplace fee calculators, reverse pricing solvers, stock-style historical fee trend charts, and multi-platform profit comparisons.",
  icons: {
    icon: [
      { url: "/tp-icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/tp-icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/tp-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/tp-favicon.ico", sizes: "48x48" },
      { url: "/tp-icon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/tp-favicon.ico"],
    apple: [
      {
        url: "/tp-apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('tallypayout_theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}else if(window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.setAttribute('data-theme','dark');}else{document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={ibmPlexSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs.txt"
          href="/llms.txt"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <LanguageProvider>
            <SellerWorkspaceProvider>
              <SiteChrome>{children}</SiteChrome>
            </SellerWorkspaceProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
