import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Sans_3 as Source_Sans_Pro } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

const sourceSans = Source_Sans_Pro({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-source-sans",
})

export const metadata: Metadata = {
  title: "Danilo Remodeling LLC - Transform Your Home with Timeless Craftsmanship",
  description:
    "Professional home remodeling services in your area. From modern kitchen upgrades to complete home renovations, we deliver precision, passion, and lasting beauty in every project. Get your free estimate today.",
  keywords: [
    "home remodeling",
    "kitchen renovation",
    "bathroom remodel",
    "home renovation",
    "custom carpentry",
    "interior design",
    "home improvement",
    "construction services",
    "residential remodeling",
    "Danilo Remodeling LLC",
  ],
  authors: [{ name: "Danilo Remodeling LLC" }],
  creator: "Danilo Remodeling LLC",
  publisher: "Danilo Remodeling LLC",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://daniloremodeling.com",
    siteName: "Danilo Remodeling LLC",
    title: "Danilo Remodeling LLC - Transform Your Home with Timeless Craftsmanship",
    description:
      "Professional home remodeling services. From modern upgrades to complete renovations, we deliver precision, passion, and lasting beauty in every project.",
    images: [
      {
        url: "/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Danilo Remodeling LLC - Professional Home Remodeling Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Danilo Remodeling LLC - Transform Your Home with Timeless Craftsmanship",
    description:
      "Professional home remodeling services. From modern upgrades to complete renovations, we deliver precision, passion, and lasting beauty.",
    images: ["/images/logo.png"],
    creator: "@daniloremodeling",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
  category: "construction",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
