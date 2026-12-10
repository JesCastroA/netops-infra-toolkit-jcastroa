# Etapa 1: Construccion y pruebas unitarias
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY tsconfig.json jest.config.js run-tests.js ./
COPY src ./src
COPY test ./test

RUN npm run build

# Etapa 2: Imagen final de produccion
FROM node:20-alpine
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist
COPY acceptance-test.js ./

CMD ["node", "dist/index.js"]
