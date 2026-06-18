# Usamos una imagen oficial de Python súper ligera
FROM python:3.11-slim

# Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos el archivo de requerimientos
COPY requirements.txt .

# Instalamos las librerías sin que Windows se entere
RUN pip install --no-cache-dir -r requirements.txt

# Copiamos el resto de tu código
COPY . .

# Exponemos el puerto
EXPOSE 8000

# Comando para arrancar el servidor
CMD ["python", "main.py"]