# Образ с Node.js
FROM node:22-alpine

WORKDIR /app

# Сначала ставим зависимости (так Docker кэширует этот шаг)
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Копируем остальной код
COPY . .

EXPOSE 5000
CMD ["node", "index.js"]
