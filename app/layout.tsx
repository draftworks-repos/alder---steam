import type { Metadata } from 'next';
import { DM_Sans, Young_Serif } from 'next/font/google';
import './globals.css';
import { CAFE_CONFIG } from '@/lib/cafe-config';

const youngSerif = Young_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-young-serif',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${CAFE_CONFIG.name} — Cafe & Bakery in ${CAFE_CONFIG.city}`,
  description: `Specialty coffee, small-batch bakery, and seasonal cafe fare in ${CAFE_CONFIG.city}. Explore our menu, daily favorites, hours, and directions.`,
  openGraph: {
    title: `${CAFE_CONFIG.name} — Cafe & Bakery in ${CAFE_CONFIG.city}`,
    description: `Specialty coffee, small-batch bakery, and seasonal cafe fare in ${CAFE_CONFIG.city}.`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CAFE_CONFIG.name} — Cafe & Bakery in ${CAFE_CONFIG.city}`,
    description: `Specialty coffee, small-batch bakery, and seasonal cafe fare in ${CAFE_CONFIG.city}.`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${youngSerif.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen bg-white text-[#1b2826] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
