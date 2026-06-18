import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Award, TrendingUp, RotateCcw,
  Cpu, Settings, Users, Zap, ShieldCheck,
  Target, Database, Network, Sparkles, Globe, Leaf,
} from 'lucide-react';

// ─── Visual metadata (icons & colors — never from API) ────────────────────────

const DIMENSION_META = [
  { label: 'Estrategia',     icon: Target,    color: 'text-blue-600',    bg: 'bg-blue-600'    },
  { label: 'Tecnologia',     icon: Cpu,       color: 'text-violet-600',  bg: 'bg-violet-500'  },
  { label: 'Operaciones',    icon: Settings,  color: 'text-emerald-600', bg: 'bg-emerald-500' },
  { label: 'Personas',       icon: Users,     color: 'text-amber-600',   bg: 'bg-amber-500'   },
  { label: 'Datos',          icon: Database,  color: 'text-cyan-600',    bg: 'bg-cyan-500'    },
  { label: 'Conectividad',   icon: Network,   color: 'text-indigo-600',  bg: 'bg-indigo-500'  },
  { label: 'Inteligencia',   icon: Sparkles,  color: 'text-rose-600',    bg: 'bg-rose-500'    },
  { label: 'Ecosistema',     icon: Globe,     color: 'text-teal-600',    bg: 'bg-teal-500'    },
  { label: 'Sostenibilidad', icon: Leaf,      color: 'text-green-600',   bg: 'bg-green-500'   },
];

// ─── Mock fallback data (used when there is no API response) ──────────────────

const MOCK_GLOBAL = 2.9;

const MOCK_DIMENSIONS = [
  { label: 'Estrategia',     score: 3.1, maturity: 'Definido'  },
  { label: 'Tecnologia',     score: 2.8, maturity: 'Emergente' },
  { label: 'Operaciones',    score: 3.5, maturity: 'Integrado' },
  { label: 'Personas',       score: 3.0, maturity: 'Definido'  },
  { label: 'Datos',          score: 2.6, maturity: 'Definido'  },
  { label: 'Conectividad',   score: 2.9, maturity: 'Definido'  },
  { label: 'Inteligencia',   score: 2.4, maturity: 'Emergente' },
  { label: 'Ecosistema',     score: 2.7, maturity: 'Definido'  },
  { label: 'Sostenibilidad', score: 2.5, maturity: 'Emergente' },
];

// ─── Static recommendations ───────────────────────────────────────────────────

const RECOMMENDATIONS = [
  {
    priority: 1,
    icon: Zap,
    color: 'blue',
    title: 'Implementar arquitectura de datos en tiempo real',
    desc:  'Desplegar sensores IIoT y middleware de integración OT/IT para habilitar el monitoreo continuo de KPIs productivos.',
    effort: 'Alto',
    impact: 'Crítico',
  },
  {
    priority: 2,
    icon: Users,
    color: 'violet',
    title: 'Programa de upskilling en competencias digitales',
    desc:  'Diseñar e implementar un plan de capacitación estructurado en herramientas de automatización y análisis de datos para mandos operativos.',
    effort: 'Medio',
    impact: 'Alto',
  },
  {
    priority: 3,
    icon: ShieldCheck,
    color: 'emerald',
    title: 'Establecer política de ciberseguridad industrial',
    desc:  'Definir y documentar las políticas de seguridad para sistemas ICS/SCADA, incluyendo segmentación de red y protocolos de respuesta a incidentes.',
    effort: 'Medio',
    impact: 'Alto',
  },
];

const REC_COLORS = ['blue', 'violet', 'emerald'];
const REC_ICONS  = [Zap, Users, ShieldCheck];

const COLOR_BADGE = {
  blue:    'bg-blue-50 text-blue-700 border-blue-200',
  violet:  'bg-violet-50 text-violet-700 border-violet-200',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

const EFFORT_COLOR = {
  Alto:  'bg-rose-50 text-rose-700',
  Medio: 'bg-amber-50 text-amber-700',
  Bajo:  'bg-emerald-50 text-emerald-700',
};

const IMPACT_COLOR = {
  Crítico: 'bg-rose-50 text-rose-700',
  Alto:    'bg-amber-50 text-amber-700',
  Medio:   'bg-slate-100 text-slate-600',
};

const MAX_INDEX = 5.0;

function getMaturityLabel(score) {
  if (score < 1.8) return { label: 'Inicial',       color: 'text-rose-600'    };
  if (score < 2.6) return { label: 'Emergente',     color: 'text-amber-600'   };
  if (score < 3.4) return { label: 'Definido',      color: 'text-blue-600'    };
  if (score < 4.2) return { label: 'Integrado',     color: 'text-emerald-600' };
  return                  { label: 'Transformador', color: 'text-violet-600'  };
}

// ─── Component ────────────────────────────────────────────────────────────────

const ReportView = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const apiData = location.state?.apiData;

  const globalScore = apiData?.global_score ?? MOCK_GLOBAL;
  const GLOBAL_PCT  = (globalScore / MAX_INDEX) * 100;
  const { label, color } = getMaturityLabel(globalScore);

  // Merge API dimension data with static visual metadata
  const rawDims = apiData?.dimensions ?? MOCK_DIMENSIONS;
  const DIMENSIONS = DIMENSION_META.map((meta, i) => ({
    ...meta,
    ...(rawDims[i] ?? MOCK_DIMENSIONS[i]),
  }));

  // Merge API recommendations with display-only metadata (icon, color, priority)
  const rawRecs = apiData?.recommendations ?? RECOMMENDATIONS;
  const displayRecs = rawRecs.map((rec, i) => ({
    priority: rec.priority ?? i + 1,
    icon:     rec.icon     ?? REC_ICONS[i % REC_ICONS.length],
    color:    rec.color    ?? REC_COLORS[i % REC_COLORS.length],
    title:    rec.title,
    desc:     rec.desc ?? rec.description,
    effort:   rec.effort,
    impact:   rec.impact,
  }));

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-50">
              <Award className="w-5 h-5 text-blue-700" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 leading-none">Reporte de Diagnóstico</h1>
              <p className="text-xs text-slate-500 mt-0.5">Industry 4.0 Assessment — Resultados TFM</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Nueva evaluación
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-8">

        {/* ── Global Index card ──────────────────────────────────── */}
        <section aria-labelledby="global-heading">
          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 rounded-2xl shadow-2xl p-8 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-500 opacity-10 blur-3xl" aria-hidden="true" />

            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {/* Score ring */}
              <div className="shrink-0 flex flex-col items-center justify-center w-32 h-32 rounded-full bg-white/10 border-4 border-blue-400/40 backdrop-blur-sm">
                <span className="text-4xl font-black text-white tabular-nums leading-none">{globalScore}</span>
                <span className="text-blue-300 text-xs font-semibold mt-1">/ {MAX_INDEX}</span>
              </div>

              <div className="flex-1 space-y-3">
                <div>
                  <p className="text-blue-300 text-xs font-semibold uppercase tracking-widest" id="global-heading">
                    Índice de Madurez Global
                  </p>
                  <p className="text-3xl font-bold text-white mt-1 tracking-tight">
                    Nivel <span className={color}>{label}</span>
                  </p>
                </div>
                <p className="text-blue-200 text-sm max-w-md leading-relaxed">
                  La organización ha formalizado sus procesos core pero aún presenta brechas en tecnología e integración de datos para avanzar hacia el nivel Integrado.
                </p>
                {/* Global progress bar */}
                <div className="w-full max-w-sm">
                  <div className="flex justify-between text-xs text-blue-300 mb-1 font-medium">
                    <span>Inicial</span><span>Emergente</span><span>Definido</span><span>Integrado</span><span>Transformador</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={globalScore}
                    aria-valuemin={0}
                    aria-valuemax={MAX_INDEX}
                    aria-label={`Índice de madurez: ${globalScore} de ${MAX_INDEX}`}
                    className="h-2.5 rounded-full bg-white/10 overflow-hidden"
                  >
                    <div
                      className="h-full rounded-full bg-blue-400 transition-all duration-700"
                      style={{ width: `${GLOBAL_PCT}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Dimension bars ─────────────────────────────────────── */}
        <section aria-labelledby="dimensions-heading">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-8">
            <h2 id="dimensions-heading" className="text-lg font-bold text-slate-900 mb-6">
              Madurez por Dimensión
            </h2>
            <div className="space-y-5">
              {DIMENSIONS.map(({ label: dimLabel, icon: Icon, score, maturity, color: textColor, bg }) => {
                const pct = (score / MAX_INDEX) * 100;
                return (
                  <div key={dimLabel}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${textColor}`} aria-hidden="true" />
                        <span className="text-sm font-semibold text-slate-800">{dimLabel}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${textColor} ${bg.replace('bg-', 'bg-').replace('-500', '-50').replace('-600', '-50')}`}>
                          {maturity}
                        </span>
                        <span className="text-sm font-bold text-slate-700 tabular-nums w-8 text-right">
                          {score}
                        </span>
                      </div>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={score}
                      aria-valuemin={0}
                      aria-valuemax={MAX_INDEX}
                      aria-label={`${dimLabel}: ${score} de ${MAX_INDEX}`}
                      className="h-2 rounded-full bg-slate-100 overflow-hidden"
                    >
                      <div
                        className={`h-full rounded-full ${bg} transition-all duration-700`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Top recommendations ────────────────────────────────── */}
        <section aria-labelledby="recs-heading">
          <h2 id="recs-heading" className="text-lg font-bold text-slate-900 mb-4">
            Top Recomendaciones Priorizadas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {displayRecs.map(({ priority, icon: Icon, color, title, desc, effort, impact }) => (
              <article
                key={priority}
                className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 flex flex-col gap-4"
              >
                {/* Priority badge + icon */}
                <div className="flex items-start justify-between">
                  <div className={`p-2.5 rounded-xl ${COLOR_BADGE[color].split(' ')[0]}`}>
                    <Icon className={`w-5 h-5 ${COLOR_BADGE[color].split(' ')[1]}`} aria-hidden="true" />
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${COLOR_BADGE[color]}`}>
                    #{priority}
                  </span>
                </div>

                {/* Text */}
                <div className="flex-1 space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">{title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
                </div>

                {/* Effort / Impact chips */}
                <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${EFFORT_COLOR[effort]}`}>
                    Esfuerzo: {effort}
                  </span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${IMPACT_COLOR[impact]}`}>
                    Impacto: {impact}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
};

export default ReportView;
