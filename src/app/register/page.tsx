'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, ArrowRight, CheckCircle } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';
import { withBasePath } from '@/lib/publicPath';

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setRegistered(true);
      setTimeout(() => {
        window.location.href = withBasePath('/learn-page-aprende/');
      }, 1500);
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-andean-gradient flex items-center justify-center px-4 py-12">
      <div className="fixed top-20 right-10 w-72 h-72 blob-gold pointer-events-none opacity-50" />
      <div className="fixed bottom-20 left-0 w-64 h-64 blob-terracotta pointer-events-none opacity-40" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <AppLogo size={44} />
            <span className="font-extrabold text-2xl tracking-tight text-foreground group-hover:text-primary transition-colors">
              ILLARI
            </span>
          </Link>
          <p className="text-sm text-muted-foreground mt-2">Comienza tu viaje de aprendizaje</p>
        </div>

        <div className="bg-card border border-border rounded-2xl shadow-card p-8">
          {registered ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-forest/15 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-forest" />
              </div>
              <p className="text-lg font-700 text-foreground">¡Cuenta creada!</p>
              <p className="text-sm text-muted-foreground mt-1">Redirigiendo a tus módulos...</p>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-800 text-foreground mb-1">Crea tu cuenta</h1>
              <p className="text-sm text-muted-foreground mb-6">Únete a ILLARI y aprende quechua y aimara</p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-600 text-foreground" htmlFor="name">
                    Nombre completo
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                </div>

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
                  <label className="text-sm font-600 text-foreground" htmlFor="reg-password">
                    Contraseña
                  </label>
                  <div className="relative">
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                      required
                      minLength={6}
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

                <div className="flex items-start gap-2 mt-1">
                  <input type="checkbox" required id="terms" className="w-4 h-4 mt-0.5 rounded border-border accent-primary" />
                  <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                    Acepto los{' '}
                    <button type="button" className="text-primary font-600 hover:text-clay transition-colors">
                      términos y condiciones
                    </button>{' '}
                    del proyecto educativo ILLARI
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover shadow-btn disabled:opacity-60 disabled:cursor-not-allowed transition-all mt-2"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Creando cuenta...
                    </span>
                  ) : (
                    <>
                      Crear cuenta gratis
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>

              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-muted-foreground">o</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <p className="text-center text-sm text-muted-foreground">
                ¿Ya tienes cuenta?{' '}
                <Link href="/login" className="text-primary font-600 hover:text-clay transition-colors">
                  Inicia sesión
                </Link>
              </p>
            </>
          )}
        </div>

        <div className="mt-4 p-3 rounded-xl bg-gold/10 border border-gold/20 text-center">
          <p className="text-xs text-muted-foreground">
            <span className="font-600 text-gold">Prototipo escolar</span> — Registro simulado, sin datos reales
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          <Link href="/" className="hover:text-foreground transition-colors">← Volver al inicio</Link>
        </p>
      </div>
    </main>
  );
}
