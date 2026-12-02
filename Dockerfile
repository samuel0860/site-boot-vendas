# Estágio 1: build do Vite (pré-render)
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG VITE_PANEL_URL=https://bot.raizdev.com.br
ARG VITE_SITE_URL
ARG VITE_GA4_ID
ARG VITE_META_PIXEL_ID
RUN npm run build && node scripts/csp.mjs

# Estágio 2: nginx servindo os arquivos estáticos
FROM nginx:1.27-alpine
COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
