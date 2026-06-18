import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Factory, Building2, ArrowRight, Check, ChevronDown } from 'lucide-react';
import { AssessmentContext } from '../context/AssessmentContext';

const STEPS = [
  { num: 1, label: 'Acceso',    done: true  },
  { num: 2, label: 'Perfil',    done: false, current: true },
  { num: 3, label: 'Evaluación', done: false },
];

const StepBar = () => (
  <nav aria-label="Progreso del proceso" className="flex items-center gap-0 mb-10">
    {STEPS.map((step, i) => (
      <React.Fragment key={step.num}>
        <div className="flex items-center gap-2">
          <div
            className={[
              'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
              step.done    ? 'bg-blue-700 text-white' :
              step.current ? 'bg-blue-700 text-white ring-4 ring-blue-200' :
                             'bg-slate-100 text-slate-500 border border-slate-200',
            ].join(' ')}
            aria-current={step.current ? 'step' : undefined}
          >
            {step.done ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : step.num}
          </div>
          <span className={[
            'text-sm font-medium whitespace-nowrap',
            step.done || step.current ? 'text-blue-700' : 'text-slate-400',
          ].join(' ')}>
            {step.label}
          </span>
        </div>
        {i < STEPS.length - 1 && (
          <div className={['flex-1 h-px mx-3 min-w-6', i === 0 ? 'bg-blue-300' : 'bg-slate-200'].join(' ')} aria-hidden="true" />
        )}
      </React.Fragment>
    ))}
  </nav>
);

const SelectField = ({ id, label, value, onChange, children }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-semibold text-slate-700 mb-1.5">
      {label}
    </label>
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={onChange}
        className="w-full appearance-none pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent focus:bg-white transition-all cursor-pointer"
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden="true" />
    </div>
  </div>
);

const ProfileView = () => {
  const { dispatch } = useContext(AssessmentContext);
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ sector: 'metalmecanica' });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: 'SET_METADATA', payload: profile });
    navigate('/assessment');
  };

  return (
    <div className="min-h-screen w-full flex">

      {/* ── Left panel ───────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-2/5 relative flex-col justify-between p-12 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-500 opacity-10 blur-3xl animate-pulse" aria-hidden="true" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-indigo-400 opacity-10 blur-3xl animate-pulse" aria-hidden="true" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="p-2 rounded-xl bg-white/10 backdrop-blur-sm">
            <Factory className="w-6 h-6 text-white" aria-hidden="true" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">Industry 4.0 Assessment</span>
        </div>

        <div className="relative z-10 space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-white leading-tight tracking-tight">
              Configura el<br />contexto<br />organizacional
            </h2>
            <p className="mt-4 text-blue-200 text-sm leading-relaxed max-w-xs">
              Estos metadatos permiten al motor de inferencia adaptativa calibrar los pesos y umbrales específicos para tu industria.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { icon: Building2, label: 'Sector industrial reconocido' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-blue-500/20 shrink-0">
                  <Icon className="w-4 h-4 text-blue-300" aria-hidden="true" />
                </div>
                <span className="text-blue-100 text-sm">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-blue-400 text-xs">TFM — Universidad © 2025</p>
      </div>

      {/* ── Right panel ──────────────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center bg-slate-50 px-6 py-12">
        <div className="w-full max-w-md">
          <StepBar />

          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 px-8 py-10">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Perfil de la Organización
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Configure los metadatos para la inferencia adaptativa
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <SelectField
                id="sector"
                label="Sector Industrial"
                value={profile.sector}
                onChange={(e) => setProfile({ ...profile, sector: e.target.value })}
              >
                <option value="automotriz" disabled>Automotriz / Componentes</option>
                <option value="alimentos" disabled>Alimentos y Bebidas</option>
                <option value="metalmecanica">Metalmecánica / Maquinaria</option>
                <option value="quimico" disabled>Químico / Farmacéutico</option>
              </SelectField>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-bold text-sm rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 cursor-pointer"
                >
                  Iniciar Evaluación de Madurez
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>

          <p className="text-center text-xs text-slate-400 mt-6">
            Sistema TFM — Capa de Inferencia Adaptativa
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
