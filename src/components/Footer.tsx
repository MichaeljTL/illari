import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const footerLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Aprende', href: '/learn-page-aprende' },
  { label: 'Cultura', href: '/#cultura' },
  { label: 'Progreso', href: '/#progreso' },
  { label: 'Sobre nosotros', href: '/#sobre-nosotros' },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Textile stripe accent */}
      <div className="textile-stripe w-full" />

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <AppLogo size={32} />
              <span className="font-extrabold text-xl text-primary-foreground">ILLARI</span>
            </div>
            <p className="text-sm text-muted max-w-xs leading-relaxed">
              Aprende. Valora. Preserva.
            </p>
            <p className="text-xs text-muted/60 mt-1">
              Proyecto de emprendimiento escolar — 2026
            </p>
          </div>

          {/* Nav */}
          <nav>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks?.map((link) => (
                <li key={`footer-${link?.label}`}>
                  <Link
                    href={link?.href}
                    className="text-sm text-muted hover:text-primary-foreground transition-colors duration-150"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-muted/20 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted/50">
            © 2026 ILLARI. Proyecto educativo escolar — Perú.
          </p>
          <p className="text-xs text-muted/40 italic">
            Preservando las lenguas originarias del Perú
          </p>
        </div>
      </div>
    </footer>
  );
}