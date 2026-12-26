import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, IBM_Plex_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { company } from "@/data/company";
import { absoluteUrl } from "@/lib/utils";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: "#102C46",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: `${company.name} | HC Group`,
    template: `%s — ${company.shortName}`,
  },
  description: company.summary,
  applicationName: company.shortName,
  keywords: [
    "Hengchen Group",
    "HC Group",
    "new energy Bangladesh",
    "food processing Bangladesh",
    "natural mineral water",
    "cosmetics manufacturing",
    "chain catering",
    "industrial group Dhaka",
    "BSTI certified manufacturing",
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  publisher: company.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: company.name,
    title: `${company.name} — ${company.tagline}`,
    description: company.summary,
    url: company.siteUrl,
    locale: "en_US",
    images: [
      {
        url: "/images/facilities/industrial-park.jpg",
        width: 1600,
        height: 907,
        alt: "Hengchen Group standardized industrial park",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} — ${company.tagline}`,
    description: company.summary,
    images: ["/images/facilities/industrial-park.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: true, address: true, email: true },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  alternateName: [company.shortName, company.nameZh],
  url: company.siteUrl,
  logo: absoluteUrl("/logos/hc-group-logo.jpg"),
  description: company.summary,
  slogan: company.motto,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ventura Mall",
    addressLocality: "Gulshan-2, Dhaka",
    addressCountry: "BD",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: company.contact.phone,
    email: company.contact.email,
    contactType: "customer service",
    areaServed: "BD",
    availableLanguage: ["English", "Chinese"],
  },
  sameAs: [company.social.facebook, company.social.instagram],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
