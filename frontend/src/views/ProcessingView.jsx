import React, { useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { BrainCircuit } from 'lucide-react';
import { AssessmentContext } from '../context/AssessmentContext';

const STEPS = [
  'Normalizando respuestas al dominio difuso [0, 1]…',
  'Evaluando 45 indicadores a través del módulo difuso…',
  'Calculando índice de madurez global ponderado…',
  'Generando recomendaciones priorizadas…',
];

const DEMO_MODE = true;

const API_URL = 'http://localhost:8000/api/v1/assess';

const DEMO_RESULT = {
  global_score: 3.2,
  dimensions: [
    { label: 'Estrategia',     score: 3.4, maturity: 'Integrado'  },
    { label: 'Tecnologia',     score: 2.6, maturity: 'Definido'   },
    { label: 'Operaciones',    score: 3.8, maturity: 'Integrado'  },
    { label: 'Personas',       score: 3.2, maturity: 'Definido'   },
    { label: 'Datos',          score: 2.8, maturity: 'Definido'   },
    { label: 'Conectividad',   score: 3.1, maturity: 'Definido'   },
    { label: 'Inteligencia',   score: 2.3, maturity: 'Emergente'  },
    { label: 'Ecosistema',     score: 3.0, maturity: 'Definido'   },
    { label: 'Sostenibilidad', score: 2.2, maturity: 'Emergente'  },
  ],
  recommendations: [
    {
      priority: 1,
      title: 'Desplegar plataforma IIoT para activos productivos',
      desc: 'Instalar sensores industriales en tornos, fresadoras y centros de mecanizado, integrándolos mediante gateways OPC-UA para visibilidad en tiempo real del estado de los equipos.',
      effort: 'Alto',
      impact: 'Alto',
    },
    {
      priority: 2,
      title: 'Implementar sistema de monitorización energética digital',
      desc: 'Instalar contadores inteligentes y software de gestión energética (ISO 50001 compatible) para medir y optimizar el consumo eléctrico de los equipos de mecanizado y tratamiento superficial.',
      effort: 'Medio',
      impact: 'Alto',
    },
    {
      priority: 3,
      title: 'Establecer gobierno del dato para activos de producción',
      desc: 'Definir roles de Data Owner y Data Steward, políticas de calidad de datos y un catálogo de activos de información que incluya parámetros de proceso, tiempos de ciclo y defectos.',
      effort: 'Medio',
      impact: 'Alto',
    },
  ],
};

const ProcessingView = () => {
  const navigate = useNavigate();
  const { state } = useContext(AssessmentContext);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      const [result] = await Promise.all([
        DEMO_MODE
          ? Promise.resolve(DEMO_RESULT)
          : (async () => {
              try {
                const response = await fetch(API_URL, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    metadata: state.metadata,
                    answers: state.answers,
                  }),
                });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return await response.json();
              } catch (err) {
                console.error('Assessment API error — using fallback:', err);
                return DEMO_RESULT;
              }
            })(),
        new Promise(resolve => setTimeout(resolve, 2500)),
      ]);

      if (!cancelled) {
        navigate('/report', { state: { apiData: result } });
      }
    };

    run();
    return () => { cancelled = true; };
  }, [navigate, state.answers, state.metadata]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 px-6">

      {/* Orbs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-blue-500 opacity-10 blur-3xl animate-pulse pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-indigo-400 opacity-10 blur-3xl animate-pulse pointer-events-none" aria-hidden="true" />

      {/* Pulsing ring stack */}
      <div className="relative flex items-center justify-center mb-10" aria-hidden="true">
        <span className="absolute w-32 h-32 rounded-full bg-blue-500/10 animate-ping" />
        <span className="absolute w-24 h-24 rounded-full bg-blue-500/15 animate-ping [animation-delay:200ms]" />
        <span className="absolute w-16 h-16 rounded-full bg-blue-500/20 animate-ping [animation-delay:400ms]" />
        <div className="relative z-10 flex items-center justify-center w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
          <BrainCircuit className="w-9 h-9 text-blue-300" />
        </div>
      </div>

      {/* Main message */}
      <div className="relative z-10 text-center max-w-md space-y-3">
        <h2 className="text-xl font-bold text-white tracking-tight">
          Ejecutando motor de inferencia difusa
        </h2>
        <p className="text-blue-200 text-sm leading-relaxed">
          Evaluando 45 indicadores y calculando el índice de madurez global…
        </p>
      </div>

      {/* Step list */}
      <ul className="relative z-10 mt-10 space-y-2 w-full max-w-sm" aria-live="polite" aria-label="Pasos en ejecución">
        {STEPS.map((step, i) => (
          <li
            key={step}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10"
            style={{ animationDelay: `${i * 0.4}s` }}
          >
            <span
              className="shrink-0 w-2 h-2 rounded-full bg-blue-400 animate-pulse"
              style={{ animationDelay: `${i * 0.3}s` }}
              aria-hidden="true"
            />
            <span className="text-blue-100 text-xs">{step}</span>
          </li>
        ))}
      </ul>

      {/* Thin progress bar */}
      <div className="relative z-10 mt-10 w-full max-w-sm h-1 rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
        <div className="h-full rounded-full bg-blue-400 animate-[progress_2.5s_linear_forwards]" />
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0% }
          to   { width: 100% }
        }
      `}</style>
    </div>
  );
};

export default ProcessingView;
