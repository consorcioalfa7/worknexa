import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { site } from "@/config/site";
import { company } from "@/config/company";
import { features } from "@/config/features";
import { ThemeProvider } from "@/components/worknexa/theme-provider";
import { SkipLink } from "@/components/worknexa/skip-link";
import { StructuredData } from "@/components/worknexa/structured-data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0a0a0f" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  colorScheme: "dark light",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${company.brand} — Business Automation Software`,
    template: `%s · ${company.brand}`,
  },
  description: company.shortDescription,
  applicationName: company.brand,
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    "business automation software",
    "workflow automation",
    "B2B SaaS",
    "business software",
    "operational productivity",
    "cloud software",
    "AI-assisted productivity",
    "WorkNexa",
  ],
  authors: [{ name: company.legalName, url: site.url }],
  creator: company.legalName,
  publisher: company.legalName,
  category: "Business Software",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.svg", "/favicon-32.png"],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: company.brand,
    title: `${company.headlinePrimary} ${company.headlineSecondary} — ${company.brand}`,
    description: company.shortDescription,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${company.brand} — ${company.positioning}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.brand} — ${company.positioning}`,
    description: company.shortDescription,
    images: ["/og.png"],
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${mono.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <SkipLink />
          <StructuredData />
          {children}
          {features.ai.enabled && null /* AI chat mounted by AIChat client component */}
        </ThemeProvider>
        <Toaster />
        <SonnerToaster position="bottom-right" />
      </body>
    </html>
  );
}
