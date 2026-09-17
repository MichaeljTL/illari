import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const footerLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Aprende', href: '/learn-page-aprende' },
  { label: 'Juegos', href: '/games' },
  { label: 'Cultura', href: '/#cultura' },
  { label: 'Progreso', href: '/#progreso' },
  { label: 'Sobre nosotros', href: '/#sobre-nosotros' },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-12 lg:py-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 textile-stripe opacity-30" />
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 relative z-10">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 mb-10">
          {/* Brand */}
          <div className="flex flex-col gap-3 max-w-xs">
            <Link href="/" className="flex items-center gap-2 group">
              <AppLogo size={36} />
              <span className="font-extrabold text-xl tracking-tight text-primary-foreground group-hover:text-primary transition-colors">
                ILLARI
              </span>
            </Link>
            <p className="text-sm text-muted/70 leading-relaxed">
              Aprende. Valora. Preserva.
            </p>
            <p className="text-xs text-muted/50">
              Plataforma educativa para el aprendizaje de lenguas originarias del Perú.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-700 text-muted/50 uppercase tracking-wider">Navegación</p>
            <ul className="flex flex-col gap-2">
              {footerLinks?.map(link => (
                <li key={`footer-${link?.label}`}>
                  <Link
                    href={link?.href}
                    className="text-sm text-muted/70 hover:text-primary-foreground transition-colors duration-150"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Auth links */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-700 text-muted/50 uppercase tracking-wider">Cuenta</p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/login" className="text-sm text-muted/70 hover:text-primary-foreground transition-colors">
                  Iniciar sesión
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-sm text-muted/70 hover:text-primary-foreground transition-colors">
                  Registrarse
                </Link>
              </li>
              <li>
                <Link href="/games" className="text-sm text-muted/70 hover:text-primary-foreground transition-colors">
                  Juegos interactivos
                </Link>
              </li>
            </ul>
          </div>

          {/* Mascot */}
          <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-4xl">🦙</span>
            <p className="text-xs font-700 text-primary">Tutor Illari</p>
            <p className="text-xs text-muted/60 text-center">Tu compañera de aprendizaje</p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted/50">
            Proyecto de emprendimiento escolar — 2026
          </p>
          <p className="text-xs text-muted/50">
            ILLARI · Lenguas originarias del Perú
          </p>
        </div>
      </div>
    </footer>
  );
}