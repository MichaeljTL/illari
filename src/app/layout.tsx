import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import '../styles/tailwind.css';

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'ILLARI — Aprende las Lenguas Originarias del Perú',
  description: 'ILLARI es una plataforma educativa escolar para aprender quechua y lenguas originarias del Perú mediante lecciones interactivas y contenido cultural.',
  icons: {
    icon: [{ url: `${publicBasePath}/favicon.ico`, type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={plusJakartaSans.variable}>
      <body className={plusJakartaSans.className}>
        {children}
</body>
    </html>
  );
}
