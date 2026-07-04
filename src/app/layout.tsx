import type { Metadata } from 'next';
import { Playfair_Display, Outfit } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Truce Coffee Bar | Specialty Coffee Aonang & Krabi',
  description: 'Let\'s take a pause from any trouble at Truce Coffee Bar. Serving the best specialty coffee, artisan drinks, and freshly baked croissants in Ao Nang, Krabi.',
  keywords: 'Specialty Coffee Aonang, Coffee Aonang, Best Coffee in Krabi, Truce Cafe, Cafe Ao Nang, Krabi Coffee Shop',
  openGraph: {
    title: 'Truce Coffee Bar | Specialty Coffee Aonang & Krabi',
    description: 'Let\'s take a pause from any trouble. Handcrafted coffee, local mocktails, and fresh bakeries in Ao Nang.',
    url: 'https://truce-coffee-aonang.vercel.app', // Placeholder
    siteName: 'Truce Coffee Bar',
    images: [
      {
        url: '/images/AboutUs.jpg',
        width: 800,
        height: 600,
        alt: 'Truce Coffee Bar Cozy Atmosphere',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Truce Coffee Bar | Specialty Coffee Aonang',
    description: 'Pause from the trouble. Exceptional specialty coffee and bakeries in Krabi.',
    images: ['/images/AboutUs.jpg'],
  },
  alternates: {
    canonical: 'https://truce-coffee-aonang.vercel.app',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${outfit.variable} scroll-smooth`}>
      <body className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow pt-[70px] bg-marble-cream">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
