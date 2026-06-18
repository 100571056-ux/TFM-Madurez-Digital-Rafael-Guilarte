import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Factory, Cpu, BarChart3, Network, ArrowRight, Lock, User } from 'lucide-react';

const FEATURES = [
  { icon: Cpu,      text: 'Diagnóstico de madurez digital en 45 indicadores' },
  { icon: BarChart3, text: 'Motor de inferencia adaptativa por sector' },
  { icon: Network,  text: 'Hoja de ruta priorizada hacia Industria 4.0' },
];

const LoginView = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="min-h-screen w-full flex">

      {/* ── Left panel ───────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900">

        {/* Animated gradient orbs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-500 opacity-10 blur-3xl animate-pulse" aria-hidden="true" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-indigo-400 opacity-10 blur-3xl animate-pulse" aria-hidden="true" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="p-2 rounded-xl bg-white/10 backdrop-blur-sm">
            <Factory className="w-6 h-6 text-white" aria-hidden="true" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">Industry 4.0 Assessment</span>
        </div>

        {/* Hero copy */}
        <div className="relative z-10 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-white leading-tight tracking-tight">
              Evalúa la madurez<br />digital de tu empresa
            </h1>
            <p className="mt-4 text-blue-200 text-base leading-relaxed max-w-sm">
              Plataforma de diagnóstico basada en el marco de referencia RAMI 4.0 adaptado a las necesidades operativas de las PYMEs.
            </p>
          </div>

          <ul className="space-y-4" aria-label="Características de la plataforma">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <div className="shrink-0 p-1.5 rounded-lg bg-blue-500/20">
                  <Icon className="w-4 h-4 text-blue-300" aria-hidden="true" />
                </div>
                <span className="text-blue-100 text-sm leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <p className="relative z-10 text-blue-400 text-xs">
          TFM — Universidad © 2025
        </p>
      </div>

      {/* ── Right panel ──────────────────────────────────────────── */}
      <div
        className="flex-1 flex items-center justify-center bg-slate-50 px-6 py-12"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 70% 35%, rgba(147,197,253,0.13) 0%, transparent 55%), ' +
            'radial-gradient(ellipse at 15% 75%, rgba(167,139,250,0.09) 0%, transparent 50%)',
        }}
      >
        <div className="w-full max-w-sm">

          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-6 lg:hidden">
            <Factory className="w-5 h-5 text-blue-700" aria-hidden="true" />
            <span className="font-bold text-slate-900 text-sm tracking-tight">Industry 4.0 Assessment</span>
          </div>

          {/* Form card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Bienvenido</h2>
              <p className="mt-1 text-sm text-slate-500">Ingresa tus credenciales para continuar</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label htmlFor="username" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Usuario
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" aria-hidden="true" />
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    placeholder="nombre.apellido"
                    value={credentials.username}
                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent focus:bg-white transition-all duration-200"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" aria-hidden="true" />
                  <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent focus:bg-white transition-all duration-200"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 mt-2 py-3 px-4 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-bold text-sm rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 cursor-pointer"
              >
                Ingresar <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-slate-400 mt-6">
            Sistema TFM — Capa de Presentación v1.0
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
