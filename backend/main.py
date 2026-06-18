import uvicorn
import numpy as np
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any
import xgboost as xgb
import shap

app = FastAPI(
    title="Industry 4.0 Digital Maturity Assessment API",
    description="Backend con módulo difuso + XGBoost para evaluación de madurez I4.0.",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Model ────────────────────────────────────────────────────────────────────

model = None
try:
    model = xgb.XGBRegressor()
    model.load_model("xgboost_maturity_model.json")
    print("XGBoost model loaded successfully.")
except Exception as e:
    print(f"Warning: Could not load XGBoost model: {e}")

# ─── Dimension config: 9 dimensiones × 5 indicadores = 45 features ───────────

DIMENSION_CONFIG = [
    ("estrategia",    "est"),
    ("tecnologia",    "tec"),
    ("operaciones",   "ope"),
    ("personas",      "per"),
    ("datos",         "dat"),
    ("conectividad",  "con"),
    ("inteligencia",  "int"),
    ("ecosistema",    "eco"),
    ("sostenibilidad","sos"),
]

DIMENSION_WEIGHTS = [0.165, 0.137, 0.143, 0.138, 0.109, 0.108, 0.107, 0.061, 0.032]
CENTROIDS = [1, 2, 3, 4, 5]

# ─── Fuzzy logic ──────────────────────────────────────────────────────────────

def fuzzy_dimensional_score(values: list) -> float:
    total_activation = 0.0
    weighted_sum = 0.0
    for c in CENTROIDS:
        activation = sum(max(0.0, 1.0 - abs(v - c)) for v in values) / len(values)
        weighted_sum += c * activation
        total_activation += activation
    if total_activation < 1e-9:
        return 3.0
    return weighted_sum / total_activation


def apply_fuzzy_module(answers: dict) -> np.ndarray:
    scores = []
    for _, prefix in DIMENSION_CONFIG:
        vals = [float(answers.get(f"{prefix}_{i}", 3.0)) for i in range(1, 6)]
        scores.append(fuzzy_dimensional_score(vals))
    return np.array(scores, dtype=np.float32)

# ─── Recommendation catalog ───────────────────────────────────────────────────

MOCK_CATALOG = {
    "estrategia": [
        {
            "title": "Formalizar la estrategia de transformación digital",
            "description": "Desarrollar un plan estratégico de digitalización a 3 años con hitos trimestrales, KPIs y responsables, alineado a los objetivos de negocio de la PYME metalmecánica.",
            "impact": "Alto",
            "effort": "Medio",
        },
        {
            "title": "Establecer un comité de innovación digital",
            "description": "Crear una estructura de gobierno con representantes de producción, TI y dirección para revisar periódicamente el avance de la hoja de ruta digital.",
            "impact": "Alto",
            "effort": "Bajo",
        },
        {
            "title": "Implementar vigilancia tecnológica sistemática",
            "description": "Adoptar herramientas de inteligencia competitiva para monitorizar tendencias en automatización, IIoT y manufactura avanzada en el sector metalmecánico.",
            "impact": "Medio",
            "effort": "Bajo",
        },
    ],
    "tecnologia": [
        {
            "title": "Desplegar plataforma IIoT para activos productivos",
            "description": "Instalar sensores industriales en tornos, fresadoras y centros de mecanizado, integrándolos mediante gateways OPC-UA para visibilidad en tiempo real del estado de los equipos.",
            "impact": "Alto",
            "effort": "Alto",
        },
        {
            "title": "Migrar sistemas de gestión a arquitectura cloud híbrida",
            "description": "Adoptar ERP/MES en nube industrial (Azure, AWS IoT) manteniendo sistemas SCADA on-premise con conectividad segura, eliminando silos de información entre planta y oficina.",
            "impact": "Alto",
            "effort": "Alto",
        },
        {
            "title": "Implementar gemelos digitales de líneas de producción",
            "description": "Crear réplicas virtuales de las células de mecanizado para simular cambios de parámetros, optimizar tiempos de ciclo y anticipar cuellos de botella antes de ejecutarlos en planta.",
            "impact": "Alto",
            "effort": "Alto",
        },
    ],
    "operaciones": [
        {
            "title": "Automatizar el mantenimiento predictivo con IA",
            "description": "Integrar modelos de ML sobre datos de vibración, temperatura y consumo eléctrico de los equipos CNC para predecir averías con 48–72 h de anticipación y generar órdenes de trabajo automáticamente.",
            "impact": "Alto",
            "effort": "Medio",
        },
        {
            "title": "Conectar MES con ERP para trazabilidad end-to-end",
            "description": "Integrar el sistema de ejecución de manufactura con el ERP corporativo para eliminar la entrada manual de datos y habilitar la trazabilidad completa de piezas y lotes.",
            "impact": "Alto",
            "effort": "Alto",
        },
        {
            "title": "Aplicar Lean Digital en operaciones de taller",
            "description": "Digitalizar tableros Kanban y herramientas de control visual con analítica en tiempo real para identificar y eliminar desperdicios (esperas, sobreproducción, retrabajos) de forma continua.",
            "impact": "Medio",
            "effort": "Medio",
        },
    ],
    "personas": [
        {
            "title": "Programa de upskilling en competencias digitales industriales",
            "description": "Diseñar itinerarios de formación en análisis de datos de producción, programación CNC avanzada y uso de herramientas IIoT para operarios, técnicos y supervisores de planta.",
            "impact": "Alto",
            "effort": "Medio",
        },
        {
            "title": "Crear centros de excelencia en tecnologías 4.0",
            "description": "Designar referentes internos en robótica colaborativa, visión artificial e IIoT que actúen como multiplicadores de conocimiento y acompañen a los equipos de planta en la adopción digital.",
            "impact": "Alto",
            "effort": "Medio",
        },
        {
            "title": "Implantar cultura data-driven en todos los niveles",
            "description": "Desarrollar dashboards accesibles para operarios y mandos medios que muestren KPIs de producción en tiempo real, fomentando decisiones basadas en datos en lugar de intuición.",
            "impact": "Medio",
            "effort": "Bajo",
        },
    ],
    "datos": [
        {
            "title": "Establecer gobierno del dato para activos de producción",
            "description": "Definir roles de Data Owner y Data Steward, políticas de calidad de datos y un catálogo de activos de información que incluya parámetros de proceso, tiempos de ciclo y defectos.",
            "impact": "Alto",
            "effort": "Medio",
        },
        {
            "title": "Implementar lago de datos industrial (Data Lake)",
            "description": "Centralizar en un repositorio unificado todos los datos de sensores, ERP, MES y calidad para habilitar el análisis histórico y el entrenamiento de modelos predictivos.",
            "impact": "Alto",
            "effort": "Alto",
        },
        {
            "title": "Desplegar dashboards operativos automatizados",
            "description": "Crear paneles de control con actualización en tiempo real que muestren OEE, tasas de defecto y tiempos de ciclo, eliminando reportes manuales y reduciendo la latencia informacional.",
            "impact": "Medio",
            "effort": "Bajo",
        },
    ],
    "conectividad": [
        {
            "title": "Conectar equipos CNC y maquinaria mediante protocolos industriales estándar",
            "description": "Implementar conectividad OPC-UA y MQTT en tornos, fresadoras y centros de mecanizado para habilitar la comunicación M2M y la recopilación automática de datos de proceso.",
            "impact": "Alto",
            "effort": "Medio",
        },
        {
            "title": "Segmentar la red OT/IT con zonas DMZ industriales",
            "description": "Separar la red de planta (OT) de la red corporativa (IT) mediante firewalls industriales y monitorización de tráfico, protegiendo los sistemas SCADA/PLC de ciberamenazas.",
            "impact": "Alto",
            "effort": "Medio",
        },
        {
            "title": "Desplegar Edge Computing para procesamiento local de datos",
            "description": "Instalar nodos de cómputo en borde en las líneas de producción para procesar datos de sensores en tiempo real, reduciendo la latencia y la dependencia de conectividad cloud.",
            "impact": "Medio",
            "effort": "Medio",
        },
    ],
    "inteligencia": [
        {
            "title": "Implementar control de calidad por visión artificial",
            "description": "Desplegar sistemas de inspección visual automatizada con cámaras industriales e IA para detectar defectos dimensionales y superficiales en piezas metálicas al 100%, eliminando la inspección manual.",
            "impact": "Alto",
            "effort": "Alto",
        },
        {
            "title": "Desarrollar modelos predictivos de demanda y planificación",
            "description": "Aplicar algoritmos de forecasting sobre datos históricos de pedidos y producción para optimizar la planificación de capacidad y reducir el stock intermedio.",
            "impact": "Alto",
            "effort": "Medio",
        },
        {
            "title": "Automatizar la optimización de parámetros de corte con IA",
            "description": "Usar aprendizaje por refuerzo sobre datos de maquinado para ajustar automáticamente velocidades de corte, avances y profundidades, maximizando la vida de herramienta y la calidad superficial.",
            "impact": "Alto",
            "effort": "Alto",
        },
    ],
    "ecosistema": [
        {
            "title": "Integrar la cadena de suministro en plataforma digital colaborativa",
            "description": "Conectar digitalmente con proveedores de materias primas y subcontratistas mediante una plataforma de Supply Chain Control Tower para visibilidad de inventarios y plazos en tiempo real.",
            "impact": "Alto",
            "effort": "Medio",
        },
        {
            "title": "Establecer alianzas con centros tecnológicos y universidades",
            "description": "Formalizar convenios de colaboración con centros de innovación en manufactura avanzada para acceder a proyectos de I+D+i, financiación pública y transferencia tecnológica.",
            "impact": "Medio",
            "effort": "Bajo",
        },
        {
            "title": "Participar en clústeres sectoriales de Industria 4.0",
            "description": "Integrarse en asociaciones metalmecánicas y clústeres industriales para compartir buenas prácticas, acceder a compras agrupadas de tecnología y ganar visibilidad ante clientes estratégicos.",
            "impact": "Medio",
            "effort": "Bajo",
        },
    ],
    "sostenibilidad": [
        {
            "title": "Implementar sistema de monitorización energética digital",
            "description": "Instalar contadores inteligentes y software de gestión energética (ISO 50001 compatible) para medir y optimizar el consumo eléctrico de los equipos de mecanizado y tratamiento superficial.",
            "impact": "Alto",
            "effort": "Medio",
        },
        {
            "title": "Digitalizar la trazabilidad ambiental de materiales y residuos",
            "description": "Implementar un sistema de gestión de residuos industriales (virutas, fluidos de corte, embalajes) con trazabilidad digital para cumplir normativa ambiental y reducir costes de gestión.",
            "impact": "Medio",
            "effort": "Medio",
        },
        {
            "title": "Integrar indicadores ESG en el cuadro de mando digital",
            "description": "Incorporar KPIs de sostenibilidad (huella de carbono, consumo hídrico, tasa de residuos valorizados) en el dashboard ejecutivo para facilitar el reporte ESG a clientes y entidades financiadoras.",
            "impact": "Medio",
            "effort": "Bajo",
        },
    ],
}


def maturity_label(score: float) -> str:
    if score < 1.8:
        return "Inicial"
    if score < 2.6:
        return "Emergente"
    if score < 3.4:
        return "Definido"
    if score < 4.2:
        return "Integrado"
    return "Transformador"


# ─── Schema ───────────────────────────────────────────────────────────────────

class AssessmentRequest(BaseModel):
    metadata: Dict[str, Any] = {}
    answers: Dict[str, Any] = {}


# ─── Endpoints ────────────────────────────────────────────────────────────────

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "Maturity Assessment Service is running normally",
        "model_loaded": model is not None,
    }


@app.post("/api/v1/assess")
def assess(request: AssessmentRequest):
    feature_vector = apply_fuzzy_module(request.answers)  # shape (9,)
    X = feature_vector.reshape(1, -1)

    if model is not None:
        global_score = float(model.predict(X)[0])
    else:
        global_score = float(np.average(feature_vector, weights=DIMENSION_WEIGHTS))

    global_score = round(max(1.0, min(5.0, global_score)), 2)

    dimensions = []
    for i, (dim_name, _) in enumerate(DIMENSION_CONFIG):
        dim_score = round(float(feature_vector[i]), 2)
        dim_score = max(1.0, min(5.0, dim_score))
        dimensions.append({
            "label": dim_name.capitalize(),
            "score": dim_score,
            "maturity": maturity_label(dim_score),
        })

    # SHAP-driven recommendations
    recommendations = []
    if model is not None:
        try:
            explainer = shap.TreeExplainer(model)
            sv = explainer.shap_values(X)
            sv_arr = np.array(sv)
            # sv_arr shape: (1, 9) for tree explainer output
            if sv_arr.ndim == 2:
                sv_9 = sv_arr[0]
            else:
                sv_9 = sv_arr

            sorted_indices = np.argsort(sv_9)  # most negative first
            seen: set = set()
            for idx in sorted_indices:
                dim_name, _ = DIMENSION_CONFIG[int(idx)]
                if dim_name not in seen:
                    seen.add(dim_name)
                    catalog = MOCK_CATALOG.get(dim_name, [])
                    if catalog:
                        recommendations.append(catalog[0])
                if len(recommendations) == 3:
                    break
        except Exception as shap_err:
            print(f"SHAP error: {shap_err}")

    # Fill up to 3 from catalog if SHAP didn't yield enough
    if len(recommendations) < 3:
        for dim_name, _ in DIMENSION_CONFIG:
            if len(recommendations) >= 3:
                break
            catalog = MOCK_CATALOG.get(dim_name, [])
            if catalog and not any(r["title"] == catalog[0]["title"] for r in recommendations):
                recommendations.append(catalog[0])

    return {
        "global_score": global_score,
        "dimensions": dimensions,
        "recommendations": recommendations[:3],
    }


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000)
