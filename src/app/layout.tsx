import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#06080f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.websiteUrl),
  icons: {
    icon: "/images/brand-icon.png",
    shortcut: "/images/brand-icon.png",
    apple: "/images/brand-icon.png",
  },
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.shortBio,
  keywords: [
    "Muhammad Aqil Hasan Al Ghifari",
    "Aqil Al Ghifari",
    "Full Stack Developer",
    "3D Lanyard Portfolio",
    "Next.js Developer",
    "React Three Fiber",
    "Creative Developer Indonesia",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.websiteUrl }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.websiteUrl,
    title: `${SITE_CONFIG.name} — Interactive 3D Developer Portfolio`,
    description: SITE_CONFIG.subheadline,
    siteName: SITE_CONFIG.shortName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
    description: SITE_CONFIG.subheadline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark`}>
      <body className="min-h-screen bg-[#06080f] text-slate-100 antialiased selection:bg-blue-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
