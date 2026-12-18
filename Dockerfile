# La construye Dokploy en brt-prod-01 en cada push a main, con el repositorio como contexto:
#   docker build -t brtech-web .
FROM node:22-alpine AS dependencias
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM dependencias AS construccion
COPY . .
# Tope de memoria: el build corre en el mismo servidor que las bases y las apps en uso.
ENV NEXT_TELEMETRY_DISABLED=1 \
    NEXT_STANDALONE=1 \
    NODE_OPTIONS=--max-old-space-size=1536
RUN npm run build

FROM node:22-alpine AS ejecucion
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000 \
    NODE_OPTIONS=--max-old-space-size=384
WORKDIR /app
COPY --from=construccion --chown=node:node /app/.next/standalone ./
COPY --from=construccion --chown=node:node /app/.next/static .next/static
COPY --from=construccion --chown=node:node /app/public public
COPY --from=construccion --chown=node:node /app/src/fonts src/fonts
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/salud').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
