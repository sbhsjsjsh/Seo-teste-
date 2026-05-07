import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppCTA from '@/components/WhatsAppCTA';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: {
    default: 'Sakir Real Estate Patna | Top Property Dealer & Agent',
    template: '%s | Sakir Real Estate Patna',
  },
  description: 'Sakir Real Estate Patna is your most trusted real estate agent and property dealer in Patna. We offer premium flats, budget apartments, commercial plots, and houses.',
  keywords: ['Sakir Real Estate Patna', 'Sakir Real Estate in Patna', 'Sakir Real Estate', 'Real Estate Agent in Patna', 'Property dealer in patna', 'Flats in Patna', 'Buy house in Patna', 'Property for sale Patna', 'Best property dealer in Patna'],
  alternates: {
    canonical: process.env.APP_URL || 'https://sakirrealestate.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: process.env.APP_URL || 'https://sakirrealestate.com',
    title: 'Sakir Real Estate Patna | Top Property Dealer',
    description: 'Find your dream home with Sakir Real Estate Patna. The leading real estate agent in Patna for Flats, Plots, and Homes.',
    siteName: 'Sakir Real Estate Patna',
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
  icons: {
    icon: 'https://i.ibb.co/v47rhL7H/file-000000007838720791ebb0a712f59e3b.png',
    shortcut: 'https://i.ibb.co/v47rhL7H/file-000000007838720791ebb0a712f59e3b.png',
    apple: 'https://i.ibb.co/v47rhL7H/file-000000007838720791ebb0a712f59e3b.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="flex min-h-screen flex-col font-sans text-slate-900 bg-slate-50" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">{children}</main>
        <WhatsAppCTA />
        <Footer />
      </body>
    </html>
  );
}
