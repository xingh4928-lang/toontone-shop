import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { MicrosoftClarity } from "@/components/MicrosoftClarity";
import { CookieConsent } from "@/components/CookieConsent";

export const metadata: Metadata = {
  title: {
    default: "Toon Tone — Free Cartoon Color Guessing Game",
    template: "%s | Toon Tone",
  },
  description:
    "A free fan-made browser color guessing game where you rebuild character-inspired color palettes from memory. New character every day. No signup, no ads — just play and share your score.",
  metadataBase: new URL("https://toontone.shop"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Toon Tone — Free Cartoon Color Guessing Game",
    description:
      "A free fan-made browser color guessing game where you rebuild character-inspired color palettes from memory.",
    type: "website",
    url: "https://toontone.shop/",
    siteName: "Toon Tone",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Toon Tone — Free Cartoon Color Guessing Game",
    description:
      "A free fan-made browser color guessing game where you rebuild character-inspired color palettes from memory.",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "ahrefs-site-verification": "kHO8rKlzWjOjiOGKVSYeXQ",
  },
};

export const viewport = {
  themeColor: "#E8590C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Toon Tone",
    url: "https://toontone.shop/",
    logo: "https://toontone.shop/logo.svg",
    email: "xingh4928@gmail.com",
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <GoogleAnalytics />
        <MicrosoftClarity />
        <ThemeProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
        <CookieConsent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: "if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) { navigator.serviceWorker.getRegistrations().then(r => r.forEach(w => w.unregister())); }",
          }}
        />
      </body>
    </html>
  );
}

