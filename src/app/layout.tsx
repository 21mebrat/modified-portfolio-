import type { Metadata, Viewport } from "next";

import { PreferencesProvider } from "@/components/PreferencesProvider";
import { getPortfolioContent } from "@/content";
import { resolveMetadataBase, siteConfig } from "@/lib/site";

import "./globals.css";

const content = getPortfolioContent();

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: {
    default: content.meta.title,
    template: "%s | Mebrat Matebie",
  },
  description: content.meta.description,
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  keywords: [
    "Mebrat Matebie",
    "Full-Stack Software Engineer",
    "TypeScript",
    "Next.js",
    "React",
    "Payload CMS",
    "Node.js",
    "MongoDB",
    "PostgreSQL",
    "Addis Ababa",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: content.meta.title,
    description: content.meta.description,
    siteName: `${siteConfig.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: content.meta.title,
    description: content.meta.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F1EA" },
    { media: "(prefers-color-scheme: dark)", color: "#161513" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('mebrat-portfolio-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}
