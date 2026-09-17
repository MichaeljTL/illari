import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import { withBasePath } from '@/lib/publicPath';
import '../styles/tailwind.css';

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
    icon: [{ url: withBasePath('/favicon.ico'), type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={plusJakartaSans.variable}>
      <body className={plusJakartaSans.className}>
        {children}
        <Toaster position="top-center" />
</body>
    </html>
  );
}
