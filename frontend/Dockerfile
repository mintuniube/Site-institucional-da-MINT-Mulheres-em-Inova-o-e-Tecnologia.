# ---------- build ----------
FROM node:22-bookworm-slim AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Variáveis VITE_* são embutidas no bundle em tempo de build
ARG VITE_API_URL=/api
ARG VITE_GITHUB_URL=
ARG VITE_DISCORD_URL=
ENV VITE_API_URL=$VITE_API_URL \
    VITE_GITHUB_URL=$VITE_GITHUB_URL \
    VITE_DISCORD_URL=$VITE_DISCORD_URL

COPY . .
RUN npm run build

# ---------- runtime ----------
FROM nginx:1.27-alpine AS runtime
ENV BACKEND_UPSTREAM=http://backend:3333
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=15s --timeout=3s --retries=5 CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
