'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Aprende', href: '/learn-page-aprende' },
  { label: 'Cultura', href: '/#cultura' },
  { label: 'Progreso', href: '/#progreso' },
  { label: 'Sobre nosotros', href: '/#sobre-nosotros' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-card/95 backdrop-blur-md shadow-card border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <AppLogo size={36} />
          <span className="font-extrabold text-xl tracking-tight text-foreground group-hover:text-primary transition-colors duration-150">
            ILLARI
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks?.map((link) => (
            <li key={`nav-${link?.label}`}>
              <Link
                href={link?.href}
                className="px-4 py-2 rounded-lg text-sm font-500 text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all duration-150"
              >
                {link?.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/learn-page-aprende"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-600 btn-primary-hover shadow-btn"
          >
            Comenzar
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted/60 transition-colors duration-150"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-card/98 backdrop-blur-md border-b border-border`}
      >
        <ul className="px-6 py-4 flex flex-col gap-1">
          {navLinks?.map((link) => (
            <li key={`mobile-nav-${link?.label}`}>
              <Link
                href={link?.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-sm font-500 text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all duration-150"
              >
                {link?.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="/learn-page-aprende"
              onClick={() => setMenuOpen(false)}
              className="block text-center px-5 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-600 btn-primary-hover"
            >
              Comenzar
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}