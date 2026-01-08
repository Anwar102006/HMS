# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY backend-node/package*.json ./backend-node/
COPY shared/package*.json ./shared/

RUN npm install

COPY . .

RUN npm run build -w shared
RUN npm run build -w backend-node
# Production stage
FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/backend-node/package*.json ./backend-node/
COPY --from=builder /app/shared/package*.json ./shared/

RUN npm install --omit=dev

COPY --from=builder /app/backend-node/dist ./backend-node/dist
COPY --from=builder /app/shared/dist ./shared/dist

ENV PORT=8080
EXPOSE 8080

CMD ["npm", "start", "-w", "backend-node"]
