import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: "Gamting Casino - Premier Online Casino & Sports Betting Platform",
  description: "Experience the ultimate online casino with Gamting. Play 500+ premium slots, live dealer games, sports betting, and exchange. Fast withdrawals, secure gaming, and 24/7 support.",
  keywords: "online casino, sports betting, live casino, slots, poker, exchange betting, casino games, jackpot, gamting",
  authors: [{ name: "Gamting Casino" }],
  openGraph: {
    title: "Gamting Casino - Premier Online Casino & Sports Betting",
    description: "Play 500+ premium casino games, live dealer tables, and sports betting. Fast payouts and 24/7 support.",
    url: "https://casino.gamting.com",
    siteName: "Gamting Casino",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Gamting Casino",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gamting Casino - Premier Online Gaming",
    description: "500+ games, live casino, sports betting. Join now!",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://casino.gamting.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
