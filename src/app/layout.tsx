import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import MobileDock from '@/components/MobileDock';
import '../styles/tailwind.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'MorganPortfolio — ICT Support & Networking',
  description: 'Morgan Kahari is an ICT Support and Networking student with hands-on experience in hardware troubleshooting, LAN setup, and IT support.',
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
  },
  openGraph: {
    title: 'Morgan Kahari — ICT Portfolio',
    description: 'ICT Support & Networking professional based in Kenya.',
    images: [{ url: '/assets/images/app_logo.png', width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      {/* pb-28 on mobile gives clearance above the MobileDock floating pill */}
      <body className={`${manrope.className} pb-28 md:pb-0`}>
        {children}
        <MobileDock />
      </body>
    </html>
  );
}