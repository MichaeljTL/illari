'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { Menu, X, LogOut, User, Flame, Zap } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Camino', href: '/camino-illari' },
  { label: 'Aprende', href: '/learn-page-aprende' },
  { label: 'Juegos', href: '/games' },
  { label: 'Vocabulario', href: '/vocabulary' },
  { label: 'Progreso', href: '/progress' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, signOut, loading } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut();
      setUserMenuOpen(false);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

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

        {/* CTA + Auth + Hamburger */}
        <div className="flex items-center gap-2">
          {!loading && (
            user ? (
              /* ── Logged-in user menu ── */
              <div className="hidden md:flex items-center gap-2 relative">
                {/* XP + Streak mini display */}
                <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-muted/50 border border-border">
                  <div className="flex items-center gap-1">
                    <Flame size={14} className="text-orange-500" />
                    <span className="text-xs font-700 text-foreground">12</span>
                  </div>
                  <div className="w-px h-3 bg-border" />
                  <div className="flex items-center gap-1">
                    <Zap size={14} className="text-amber-500" />
                    <span className="text-xs font-700 text-foreground">1,240</span>
                  </div>
                </div>

                <button
                  onClick={() => setUserMenuOpen(o => !o)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-card hover:bg-muted/40 transition-all duration-150"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <User size={13} className="text-primary" />
                  </div>
                  <span className="text-sm font-600 text-foreground max-w-[100px] truncate">
                    {user?.email?.split('@')?.[0]}
                  </span>
                </button>

                {userMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-card border border-border rounded-2xl shadow-card p-2 z-50">
                    <Link
                      href="/progress"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-foreground hover:bg-muted/60 transition-colors"
                    >
                      <User size={14} />
                      Mi perfil
                    </Link>
                    <Link
                      href="/camino-illari"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-foreground hover:bg-muted/60 transition-colors"
                    >
                      🗺️ Mi camino
                    </Link>
                    <div className="h-px bg-border my-1" />
                    <button
                      onClick={handleSignOut}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                    >
                      <LogOut size={14} />
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* ── Logged-out auth buttons ── */
              <>
                <Link
                  href="/login"
                  className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-sm font-600 text-foreground hover:bg-muted/40 transition-all duration-150"
                >
                  Ingresar
                </Link>
                <Link
                  href="/register"
                  className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-600 btn-primary-hover shadow-btn"
                >
                  Comenzar
                </Link>
              </>
            )
          )}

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
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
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
          <li className="pt-2 flex flex-col gap-2">
            {user ? (
              <button
                onClick={() => { handleSignOut(); setMenuOpen(false); }}
                className="block text-center px-5 py-3 rounded-xl border border-red-200 text-red-600 text-sm font-600 hover:bg-red-50 transition-all"
              >
                Cerrar sesión
              </button>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center px-5 py-3 rounded-xl border border-border text-foreground text-sm font-600 hover:bg-muted/40 transition-all"
                >
                  Ingresar
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center px-5 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-600 btn-primary-hover"
                >
                  Comenzar gratis
                </Link>
              </>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
}