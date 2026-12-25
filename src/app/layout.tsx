import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://a-l-x-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "A.L.X. Digital | AI-Powered Websites & 24/7 Booking Systems by Dhananjaya Dissanayake",
  description:
    "A.L.X. Digital builds high-converting Next.js websites, 24/7 AI receptionists, and automated booking portals for clinics, agencies, and modern businesses.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "A.L.X. Digital",
    title: "A.L.X. Digital — AI Websites & 24/7 Booking Automation",
    description:
      "We build AI-powered web applications and 24/7 AI receptionists that capture leads and book clients while you sleep.",
    images: [{ url: "/images/lumina-live-screenshot.png", width: 1200, height: 675, alt: "A.L.X. Digital Showcase" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "A.L.X. Digital | AI Web Engineering & Automations",
    description:
      "High-converting Next.js web apps, custom AI receptionists, and Supabase-backed client portals.",
    images: ["/images/lumina-live-screenshot.png"],
  },
};

const SCHEMA_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "A.L.X. Digital",
  url: SITE_URL,
  founder: {
    "@type": "Person",
    name: "Dhananjaya Dissanayake",
    email: "dhananjayadissanayakeofficial@gmail.com",
    sameAs: ["https://github.com/ALX32066"],
  },
  email: "dhananjayadissanayakeofficial@gmail.com",
  telephone: "+94772945838",
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen bg-black text-[#FAFAFA] font-sans selection:bg-[#38BDF8] selection:text-black">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#0EA5E9] focus:px-5 py-2.5 text-xs font-semibold text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
