import sys
import subprocess

print("Iniciando la instalación del stack tecnológico de la tesis...")
# Usamos la ruta exacta del Python ejecutable activo para evitar el error del PATH
libraries = ["fastapi", "uvicorn", "pydantic", "xgboost", "shap", "scikit-fuzzy", "pyyaml", "scikit-learn"]

try:
    subprocess.check_call([sys.executable, "-m", "pip", "install"] + libraries)
    print("\n¡ENHORABUENA! Todas las librerías se han instalado correctamente.")
except Exception as e:
    print(f"\nHubo un problema durante la instalación: {e}")
    