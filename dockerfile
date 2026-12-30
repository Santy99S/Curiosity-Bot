FROM node:20-alpine

WORKDIR /app

# Instala dependencias
COPY package*.json ./
RUN npm ci --only=production

# Copia .env ANTES de copiar el resto (para que esté disponible para dotenv)
COPY .env .

# Copia el resto del código
COPY . .

CMD ["node", "index.js"]

# Crea la carpeta y establece permisos
RUN mkdir -p /data && chmod 777 /data