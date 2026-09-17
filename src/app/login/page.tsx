'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, ArrowRight, BookOpen } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';
import { withBasePath } from '@/lib/publicPath';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setLoggedIn(true);
      setTimeout(() => {
        window.location.href = withBasePath('/learn-page-aprende/');
      }, 800);
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-andean-gradient flex items-center justify-center px-4 py-12">
      {/* Background blobs */}
      <div className="fixed top-20 right-10 w-72 h-72 blob-gold pointer-events-none opacity-50" />
      <div className="fixed bottom-20 left-0 w-64 h-64 blob-terracotta pointer-events-none opacity-40" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <AppLogo size={44} />
            <span className="font-extrabold text-2xl tracking-tight text-foreground group-hover:text-primary transition-colors">
              ILLARI
            </span>
          </Link>
          <p className="text-sm text-muted-foreground mt-2">Aprende. Valora. Preserva.</p>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-2xl shadow-card p-8">
          <h1 className="text-2xl font-800 text-foreground mb-1">Bienvenido de vuelta</h1>
          <p className="text-sm text-muted-foreground mb-6">Ingresa a tu cuenta para continuar aprendiendo</p>

          {loggedIn ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-forest/15 flex items-center justify-center mx-auto mb-4">
                <BookOpen size={32} className="text-forest" />
              </div>
              <p className="text-lg font-700 text-foreground">¡Bienvenido!</p>
              <p className="text-sm text-muted-foreground mt-1">Redirigiendo a tus módulos...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-600 text-foreground" htmlFor="email">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-600 text-foreground" htmlFor="password">
                  Contraseña
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-border accent-primary" />
                  <span className="text-sm text-muted-foreground">Recordarme</span>
                </label>
                <button type="button" className="text-sm text-primary hover:text-clay font-600 transition-colors">
                  ¿Olvidaste tu contraseña?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover shadow-btn disabled:opacity-60 disabled:cursor-not-allowed transition-all mt-2"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Ingresando...
                  </span>
                ) : (
                  <>
                    Ingresar
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          )}

          {!loggedIn && (
            <>
              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-muted-foreground">o</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <p className="text-center text-sm text-muted-foreground">
                ¿No tienes cuenta?{' '}
                <Link href="/register" className="text-primary font-600 hover:text-clay transition-colors">
                  Regístrate gratis
                </Link>
              </p>
            </>
          )}
        </div>

        {/* Demo hint */}
        <div className="mt-4 p-3 rounded-xl bg-gold/10 border border-gold/20 text-center">
          <p className="text-xs text-muted-foreground">
            <span className="font-600 text-gold">Prototipo escolar</span> — Ingresa cualquier correo y contraseña para explorar
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          <Link href="/" className="hover:text-foreground transition-colors">← Volver al inicio</Link>
        </p>
      </div>
    </main>
  );
}
