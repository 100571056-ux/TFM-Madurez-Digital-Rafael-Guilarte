import React, { useState, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Target, Cpu, Settings, Users, Database, Network, Sparkles, Globe, Leaf,
  ChevronRight, ChevronLeft, CheckCircle2, Circle,
} from 'lucide-react';
import { AssessmentContext } from '../context/AssessmentContext';

// ─── 45 Indicadores — 9 dimensiones × 5 indicadores ─────────────────────────

const DIMENSIONS = [
  {
    id: 'estrategia',
    label: 'Estrategia',
    shortLabel: 'Estrat.',
    icon: Target,
    color: 'blue',
    questions: [
      { id: 'est_1', text: '¿En qué medida existe una estrategia de transformación digital formalizada y alineada con los objetivos de negocio?' },
      { id: 'est_2', text: '¿Qué tan comprometida está la alta dirección con la adopción de Industria 4.0 como prioridad estratégica?' },
      { id: 'est_3', text: '¿Con qué nivel de madurez se gestionan las inversiones en tecnología e innovación digital?' },
      { id: 'est_4', text: '¿En qué grado se realiza una vigilancia tecnológica sistemática del entorno competitivo y sectorial?' },
      { id: 'est_5', text: '¿Cómo evalúa la capacidad organizacional para gestionar proyectos de transformación digital complejos?' },
    ],
  },
  {
    id: 'tecnologia',
    label: 'Tecnología',
    shortLabel: 'Tecnol.',
    icon: Cpu,
    color: 'violet',
    questions: [
      { id: 'tec_1', text: '¿En qué nivel se encuentran los sistemas de automatización en sus líneas de producción?' },
      { id: 'tec_2', text: '¿Qué tan integrados están los sistemas OT (operacionales) con los sistemas IT (informáticos)?' },
      { id: 'tec_3', text: '¿Cómo evalúa la adopción de tecnologías IIoT (Internet Industrial de las Cosas) en planta?' },
      { id: 'tec_4', text: '¿En qué medida se utilizan sistemas de simulación o gemelos digitales para optimizar procesos productivos?' },
      { id: 'tec_5', text: '¿Qué tan actualizada y escalable es la infraestructura tecnológica (servidores, redes, computación en la nube)?' },
    ],
  },
  {
    id: 'operaciones',
    label: 'Operaciones',
    shortLabel: 'Operac.',
    icon: Settings,
    color: 'emerald',
    questions: [
      { id: 'ope_1', text: '¿En qué grado están documentados y estandarizados los procesos productivos críticos?' },
      { id: 'ope_2', text: '¿Qué tan desarrollada está la capacidad de análisis de datos para la toma de decisiones operativas?' },
      { id: 'ope_3', text: '¿En qué medida se aplican metodologías de mejora continua (Lean, Six Sigma) con soporte digital?' },
      { id: 'ope_4', text: '¿Cómo evalúa la trazabilidad digital de los productos a lo largo de toda la cadena de valor?' },
      { id: 'ope_5', text: '¿En qué nivel de madurez se encuentra la gestión de mantenimiento predictivo o basado en condición?' },
    ],
  },
  {
    id: 'personas',
    label: 'Personas',
    shortLabel: 'Persons.',
    icon: Users,
    color: 'amber',
    questions: [
      { id: 'per_1', text: '¿Qué nivel de competencias digitales posee el personal de mandos medios y supervisión?' },
      { id: 'per_2', text: '¿Con qué intensidad se promueve la cultura de innovación y mejora continua desde la dirección?' },
      { id: 'per_3', text: '¿En qué medida existe un plan de formación en habilidades digitales e I4.0 para todos los niveles?' },
      { id: 'per_4', text: '¿Qué tan sistematizada es la identificación y gestión del talento digital dentro de la organización?' },
      { id: 'per_5', text: '¿En qué grado los empleados participan activamente en iniciativas de digitalización e innovación?' },
    ],
  },
  {
    id: 'datos',
    label: 'Datos',
    shortLabel: 'Datos',
    icon: Database,
    color: 'cyan',
    questions: [
      { id: 'dat_1', text: '¿En qué medida existe una estrategia de gobierno del dato (data governance) formal en la organización?' },
      { id: 'dat_2', text: '¿Qué tan sistematizada es la recopilación y almacenamiento de datos de producción en tiempo real?' },
      { id: 'dat_3', text: '¿En qué nivel se encuentran la calidad, integridad y disponibilidad de los datos operativos?' },
      { id: 'dat_4', text: '¿Cómo evalúa el uso de analítica avanzada (dashboards, reportes automatizados) para la decisión operativa?' },
      { id: 'dat_5', text: '¿En qué grado se explotan los datos históricos para identificar patrones y mejorar la eficiencia productiva?' },
    ],
  },
  {
    id: 'conectividad',
    label: 'Conectividad',
    shortLabel: 'Conect.',
    icon: Network,
    color: 'indigo',
    questions: [
      { id: 'con_1', text: '¿En qué medida están conectados digitalmente los equipos, máquinas y sistemas de producción (M2M/IoT)?' },
      { id: 'con_2', text: '¿Qué tan robusta y segura es la infraestructura de red industrial (OT network) de su planta?' },
      { id: 'con_3', text: '¿En qué nivel se encuentran los protocolos de comunicación industrial estandarizados (OPC-UA, MQTT)?' },
      { id: 'con_4', text: '¿Cómo evalúa la conectividad digital con proveedores y clientes a lo largo de la cadena de suministro?' },
      { id: 'con_5', text: '¿En qué grado se utiliza la computación en el borde (Edge Computing) para procesar datos en tiempo real?' },
    ],
  },
  {
    id: 'inteligencia',
    label: 'Inteligencia',
    shortLabel: 'Intel.',
    icon: Sparkles,
    color: 'rose',
    questions: [
      { id: 'int_1', text: '¿En qué medida se aplican algoritmos de machine learning o inteligencia artificial en procesos productivos?' },
      { id: 'int_2', text: '¿Qué tan desarrollada está la capacidad analítica predictiva para anticipar fallos de equipos o variaciones de demanda?' },
      { id: 'int_3', text: '¿En qué nivel se automatizan decisiones operativas mediante sistemas de inteligencia artificial?' },
      { id: 'int_4', text: '¿Cómo evalúa el uso de visión artificial o procesamiento de imágenes para control de calidad en línea?' },
      { id: 'int_5', text: '¿En qué grado se utilizan sistemas de soporte a la decisión (DSS) basados en datos en tiempo real?' },
    ],
  },
  {
    id: 'ecosistema',
    label: 'Ecosistema',
    shortLabel: 'Ecosist.',
    icon: Globe,
    color: 'teal',
    questions: [
      { id: 'eco_1', text: '¿En qué medida colabora la organización con proveedores tecnológicos, startups o centros de innovación I4.0?' },
      { id: 'eco_2', text: '¿Qué tan integrada está la empresa en plataformas digitales de cadena de suministro colaborativa?' },
      { id: 'eco_3', text: '¿En qué nivel participa la organización en alianzas, consorcios o clústeres de innovación industrial?' },
      { id: 'eco_4', text: '¿Cómo evalúa la capacidad de co-desarrollo de soluciones con clientes, proveedores o socios tecnológicos?' },
      { id: 'eco_5', text: '¿En qué grado la empresa aprovecha los programas de apoyo público (subsidios, I+D+i) para la digitalización?' },
    ],
  },
  {
    id: 'sostenibilidad',
    label: 'Sostenibilidad',
    shortLabel: 'Sosten.',
    icon: Leaf,
    color: 'green',
    questions: [
      { id: 'sos_1', text: '¿En qué medida se monitoriza y gestiona el consumo energético de las operaciones mediante herramientas digitales?' },
      { id: 'sos_2', text: '¿Qué tan desarrollada está la estrategia de sostenibilidad (ESG) integrada con la transformación digital?' },
      { id: 'sos_3', text: '¿En qué nivel se utilizan tecnologías digitales para reducir residuos, emisiones y huella ambiental?' },
      { id: 'sos_4', text: '¿Cómo evalúa la trazabilidad ambiental de los materiales y productos a lo largo del ciclo de vida?' },
      { id: 'sos_5', text: '¿En qué grado se reportan y auditan indicadores de sostenibilidad con soporte de plataformas digitales?' },
    ],
  },
];

const LIKERT = [
  { value: 1, label: 'Inicial',       desc: 'Sin implementación o conocimiento' },
  { value: 2, label: 'Emergente',     desc: 'Primeros pasos, no sistematizado' },
  { value: 3, label: 'Definido',      desc: 'Proceso documentado y repetible' },
  { value: 4, label: 'Integrado',     desc: 'Medido, controlado y alineado estratégicamente' },
  { value: 5, label: 'Transformador', desc: 'Mejora continua, innovación y referencia sectorial' },
];

// Static Tailwind classes per color (required for Tailwind v4 purge)
const COLOR_MAP = {
  blue:    { ring: 'ring-blue-600',    bg: 'bg-blue-600',    light: 'bg-blue-50',    text: 'text-blue-700',   border: 'border-blue-600',   tabActive: 'bg-blue-700 text-white',   dot: 'bg-blue-600'    },
  violet:  { ring: 'ring-violet-600',  bg: 'bg-violet-600',  light: 'bg-violet-50',  text: 'text-violet-700', border: 'border-violet-600', tabActive: 'bg-violet-700 text-white', dot: 'bg-violet-600'  },
  emerald: { ring: 'ring-emerald-600', bg: 'bg-emerald-600', light: 'bg-emerald-50', text: 'text-emerald-700',border: 'border-emerald-600',tabActive: 'bg-emerald-700 text-white', dot: 'bg-emerald-600' },
  amber:   { ring: 'ring-amber-500',   bg: 'bg-amber-500',   light: 'bg-amber-50',   text: 'text-amber-700',  border: 'border-amber-500',  tabActive: 'bg-amber-600 text-white',  dot: 'bg-amber-500'   },
  cyan:    { ring: 'ring-cyan-600',    bg: 'bg-cyan-600',    light: 'bg-cyan-50',    text: 'text-cyan-700',   border: 'border-cyan-600',   tabActive: 'bg-cyan-700 text-white',   dot: 'bg-cyan-600'    },
  indigo:  { ring: 'ring-indigo-600',  bg: 'bg-indigo-600',  light: 'bg-indigo-50',  text: 'text-indigo-700', border: 'border-indigo-600', tabActive: 'bg-indigo-700 text-white', dot: 'bg-indigo-600'  },
  rose:    { ring: 'ring-rose-600',    bg: 'bg-rose-600',    light: 'bg-rose-50',    text: 'text-rose-700',   border: 'border-rose-600',   tabActive: 'bg-rose-700 text-white',   dot: 'bg-rose-600'    },
  teal:    { ring: 'ring-teal-600',    bg: 'bg-teal-600',    light: 'bg-teal-50',    text: 'text-teal-700',   border: 'border-teal-600',   tabActive: 'bg-teal-700 text-white',   dot: 'bg-teal-600'    },
  green:   { ring: 'ring-green-600',   bg: 'bg-green-600',   light: 'bg-green-50',   text: 'text-green-700',  border: 'border-green-600',  tabActive: 'bg-green-700 text-white',  dot: 'bg-green-600'   },
};

// ─── RadioCard ────────────────────────────────────────────────────────────────

const RadioCard = ({ questionId, option, selected, onSelect, colorKey }) => {
  const colors = COLOR_MAP[colorKey];
  const isSelected = selected === option.value;
  const inputId = `${questionId}_${option.value}`;

  return (
    <label
      htmlFor={inputId}
      className={[
        'group relative flex flex-col gap-1 p-4 rounded-xl cursor-pointer transition-all duration-150 select-none',
        isSelected
          ? `ring-2 ${colors.ring} ${colors.light} shadow-sm`
          : 'ring-1 ring-slate-200 bg-white hover:ring-slate-300 hover:bg-slate-50',
      ].join(' ')}
    >
      <input
        id={inputId}
        type="radio"
        name={questionId}
        value={option.value}
        checked={isSelected}
        onChange={() => onSelect(option.value)}
        className="sr-only"
      />

      <div className="flex items-center justify-between">
        <span className={[
          'inline-flex items-center justify-center w-7 h-7 rounded-lg text-sm font-bold transition-colors',
          isSelected ? `${colors.bg} text-white` : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200',
        ].join(' ')} aria-hidden="true">
          {option.value}
        </span>
        {isSelected
          ? <CheckCircle2 className={`w-5 h-5 ${colors.text}`} aria-hidden="true" />
          : <Circle className="w-5 h-5 text-slate-300" aria-hidden="true" />
        }
      </div>

      <span className={['text-sm font-semibold mt-1', isSelected ? colors.text : 'text-slate-700'].join(' ')}>
        {option.label}
      </span>
      <span className="text-xs text-slate-500 leading-snug">{option.desc}</span>
    </label>
  );
};

// ─── Main view ────────────────────────────────────────────────────────────────

const QuestionnaireView = () => {
  const { state, dispatch } = useContext(AssessmentContext);
  const navigate = useNavigate();

  const [activeDimIdx, setActiveDimIdx] = useState(0);
  const [questionIdx, setQuestionIdx]   = useState(0);

  const totalQuestions = DIMENSIONS.reduce((n, d) => n + d.questions.length, 0);
  const answeredCount  = Object.keys(state.answers).length;
  const progressPct    = Math.round((answeredCount / totalQuestions) * 100);

  const dimension     = DIMENSIONS[activeDimIdx];
  const question      = dimension.questions[questionIdx];
  const colors        = COLOR_MAP[dimension.color];
  const DimIcon       = dimension.icon;
  const currentAnswer = state.answers[question.id] ?? null;

  const handleSelect = useCallback((value) => {
    dispatch({ type: 'SET_ANSWER', payload: { indicatorId: question.id, value } });
  }, [dispatch, question.id]);

  const handleNext = () => {
    if (questionIdx < dimension.questions.length - 1) {
      setQuestionIdx(q => q + 1);
    } else if (activeDimIdx < DIMENSIONS.length - 1) {
      setActiveDimIdx(d => d + 1);
      setQuestionIdx(0);
    } else {
      navigate('/processing');
    }
  };

  const handlePrev = () => {
    if (questionIdx > 0) {
      setQuestionIdx(q => q - 1);
    } else if (activeDimIdx > 0) {
      const prevDim = DIMENSIONS[activeDimIdx - 1];
      setActiveDimIdx(d => d - 1);
      setQuestionIdx(prevDim.questions.length - 1);
    }
  };

  const isFirst    = activeDimIdx === 0 && questionIdx === 0;
  const isLast     = activeDimIdx === DIMENSIONS.length - 1 && questionIdx === dimension.questions.length - 1;
  const globalNum  = DIMENSIONS.slice(0, activeDimIdx).reduce((n, d) => n + d.questions.length, 0) + questionIdx + 1;
  const isDimComplete = (dim) => dim.questions.every(q => state.answers[q.id] != null);

  return (
    <div
      className="min-h-screen flex flex-col bg-slate-50"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 15% 40%, rgba(147,197,253,0.10) 0%, transparent 55%), ' +
          'radial-gradient(ellipse at 85% 15%, rgba(167,139,250,0.08) 0%, transparent 50%), ' +
          'radial-gradient(ellipse at 60% 85%, rgba(110,231,183,0.07) 0%, transparent 45%)',
      }}
    >

      {/* ── Sticky header with frosted glass ─────────────────────────── */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-4">

          <div className="flex items-center gap-2 shrink-0">
            <div className={`p-1.5 rounded-lg ${colors.light}`}>
              <DimIcon className={`w-4 h-4 ${colors.text}`} aria-hidden="true" />
            </div>
            <span className="font-bold text-slate-900 text-sm hidden sm:block">Evaluación de Madurez</span>
          </div>

          <div className="flex-1 flex items-center gap-3">
            <div
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Progreso: ${answeredCount} de ${totalQuestions} indicadores respondidos`}
              className="flex-1 h-2 rounded-full bg-slate-200/70 overflow-hidden"
            >
              <div
                className={`h-full rounded-full ${colors.bg} transition-all duration-500 ease-out`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-slate-500 shrink-0 tabular-nums">
              {answeredCount}/{totalQuestions}
            </span>
          </div>

          <span className="text-xs text-slate-400 shrink-0 hidden sm:block tabular-nums">
            Pregunta {globalNum} de {totalQuestions}
          </span>
        </div>
      </header>

      {/* ── Body ─────────────────────────────────────────────────────── */}
      <div className="flex-1 flex max-w-6xl w-full mx-auto px-4 py-6 gap-6">

        {/* Sidebar */}
        <aside className="hidden md:flex flex-col gap-1 w-52 shrink-0" aria-label="Dimensiones de evaluación">
          {DIMENSIONS.map((dim, i) => {
            const C    = COLOR_MAP[dim.color];
            const Icon = dim.icon;
            const isActive = i === activeDimIdx;
            const complete = isDimComplete(dim);
            return (
              <button
                key={dim.id}
                onClick={() => { setActiveDimIdx(i); setQuestionIdx(0); }}
                aria-current={isActive ? 'true' : undefined}
                className={[
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-1',
                  C.ring,
                  isActive
                    ? `${C.light} ${C.text} font-semibold`
                    : 'text-slate-600 hover:bg-white hover:shadow-sm',
                ].join(' ')}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? C.text : 'text-slate-400'}`} aria-hidden="true" />
                <span className="flex-1 truncate">{dim.label}</span>
                {complete && <CheckCircle2 className={`w-4 h-4 shrink-0 ${C.text}`} aria-hidden="true" />}
              </button>
            );
          })}
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">

          {/* Dimension tabs (mobile) */}
          <div
            role="tablist"
            aria-label="Dimensiones"
            className="flex md:hidden gap-1.5 overflow-x-auto pb-2 mb-4 scrollbar-none"
          >
            {DIMENSIONS.map((dim, i) => {
              const C = COLOR_MAP[dim.color];
              const isActive = i === activeDimIdx;
              return (
                <button
                  key={dim.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => { setActiveDimIdx(i); setQuestionIdx(0); }}
                  className={[
                    'shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors focus:outline-none focus:ring-2',
                    C.ring,
                    isActive ? C.tabActive : 'bg-white text-slate-600 border border-slate-200',
                  ].join(' ')}
                >
                  {dim.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Question card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6 md:p-8">

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-lg ${colors.light}`}>
                  <DimIcon className={`w-4 h-4 ${colors.text}`} aria-hidden="true" />
                </div>
                <span className={`text-sm font-semibold ${colors.text}`}>{dimension.label}</span>
              </div>
              <span className="text-xs text-slate-400 tabular-nums">
                {questionIdx + 1} / {dimension.questions.length}
              </span>
            </div>

            <fieldset>
              <legend className="text-base md:text-lg font-semibold text-slate-900 leading-snug mb-6">
                {question.text}
              </legend>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3"
                role="radiogroup"
                aria-labelledby="question-legend"
              >
                {LIKERT.map((opt) => (
                  <RadioCard
                    key={opt.value}
                    questionId={question.id}
                    option={opt}
                    selected={currentAnswer}
                    onSelect={handleSelect}
                    colorKey={dimension.color}
                  />
                ))}
              </div>
            </fieldset>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
              <button
                onClick={handlePrev}
                disabled={isFirst}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                Anterior
              </button>

              <button
                onClick={handleNext}
                disabled={currentAnswer === null}
                className={[
                  'flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
                  colors.ring,
                  currentAnswer !== null
                    ? `${colors.bg} hover:opacity-90 active:opacity-80 cursor-pointer`
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed',
                ].join(' ')}
                aria-disabled={currentAnswer === null}
              >
                {isLast ? 'Finalizar evaluación' : 'Siguiente'}
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Question dots for current dimension */}
          <div
            role="tablist"
            aria-label={`Preguntas de ${dimension.label}`}
            className="flex items-center justify-center gap-2 mt-5"
          >
            {dimension.questions.map((q, i) => {
              const answered  = state.answers[q.id] != null;
              const isCurrent = i === questionIdx;
              return (
                <button
                  key={q.id}
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Pregunta ${i + 1}${answered ? ', respondida' : ''}`}
                  onClick={() => setQuestionIdx(i)}
                  className={[
                    'rounded-full transition-all focus:outline-none focus:ring-2',
                    colors.ring,
                    isCurrent
                      ? `w-6 h-2.5 ${colors.bg}`
                      : answered
                        ? `w-2.5 h-2.5 ${colors.dot} opacity-60`
                        : 'w-2.5 h-2.5 bg-slate-300',
                  ].join(' ')}
                />
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
};

export default QuestionnaireView;
