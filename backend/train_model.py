import numpy as np
import xgboost as xgb

print("Iniciando generación de datos sintéticos (1000 muestras, 9 scores difusos)...")
np.random.seed(42)

DIMENSION_PREFIXES = ["est", "tec", "ope", "per", "dat", "con", "int", "eco", "sos"]
WEIGHTS = [0.165, 0.137, 0.143, 0.138, 0.109, 0.108, 0.107, 0.061, 0.032]
CENTROIDS = [1, 2, 3, 4, 5]


def fuzzy_dimensional_score(values):
    total_activation = 0.0
    weighted_sum = 0.0
    for c in CENTROIDS:
        activation = sum(max(0.0, 1.0 - abs(v - c)) for v in values) / len(values)
        weighted_sum += c * activation
        total_activation += activation
    if total_activation < 1e-9:
        return 3.0
    return weighted_sum / total_activation


X = np.zeros((1000, 9), dtype=np.float32)
for i in range(1000):
    answers = np.random.randint(1, 6, size=45)
    for d in range(9):
        vals = answers[d * 5:(d + 1) * 5].tolist()
        X[i, d] = fuzzy_dimensional_score(vals)

# Target: weighted sum + business rules + noise
y_base = X @ np.array(WEIGHTS, dtype=np.float32)

penalty = np.where(X[:, 2] < 2.0, 0.4, 0.0)
bonus   = np.where((X[:, 1] > 3.5) & (X[:, 4] > 3.5), 0.3, 0.0)
noise   = np.random.normal(0, 0.2, 1000).astype(np.float32)

y = np.clip(y_base - penalty + bonus + noise, 1.0, 5.0)

print("Entrenando XGBRegressor con 9 features (scores difusos)...")
model = xgb.XGBRegressor(
    n_estimators=100,
    max_depth=4,
    learning_rate=0.1,
    objective='reg:squarederror',
    random_state=42,
)
model.fit(X, y)

model.save_model("xgboost_maturity_model.json")
print("¡ÉXITO! Modelo guardado como 'xgboost_maturity_model.json' (9 variables).")
