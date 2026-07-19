import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KIMI Construction | Building Tomorrow's Landmarks Today",
    template: "%s | KIMI Construction",
  },
  description:
    "A premier construction company delivering architectural excellence across commercial, residential, and infrastructure projects worldwide.",
  keywords: [
    "construction",
    "architecture",
    "engineering",
    "commercial construction",
    "residential construction",
    "infrastructure",
    "project management",
  ],
  authors: [{ name: "KIMI Construction" }],
  creator: "KIMI Construction",
  publisher: "KIMI Construction",
  metadataBase: new URL("https://kimi-construction.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kimi-construction.com",
    siteName: "KIMI Construction",
    title: "KIMI Construction | Building Tomorrow's Landmarks Today",
    description:
      "A premier construction company delivering architectural excellence across commercial, residential, and infrastructure projects worldwide.",
    images: [
      {
        url: "/images/og/default.jpg",
        width: 1200,
        height: 630,
        alt: "KIMI Construction",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KIMI Construction | Building Tomorrow's Landmarks Today",
    description:
      "A premier construction company delivering architectural excellence.",
    images: ["/images/og/default.jpg"],
    creator: "@kimi_construction",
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "KIMI Construction",
              url: "https://kimi-construction.com",
              logo: "https://kimi-construction.com/logo.svg",
              description:
                "A premier construction company delivering architectural excellence.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "200 Park Avenue",
                addressLocality: "New York",
                addressRegion: "NY",
                postalCode: "10166",
                addressCountry: "US",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+1-555-123-4567",
                contactType: "sales",
              },
              sameAs: [
                "https://linkedin.com/company/kimi-construction",
                "https://twitter.com/kimi_construction",
                "https://instagram.com/kimi_construction",
                "https://facebook.com/kimi-construction",
                "https://youtube.com/@kimi-construction",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main>{children}</main>
          <Footer />
          <Toaster
            position="top-right"
            richColors
            closeButton
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
