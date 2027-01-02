FROM node:26-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json prisma7.config.ts ./
COPY prisma ./prisma
RUN npm ci

FROM deps AS build
COPY . .
ARG BETTER_AUTH_URL=http://localhost:3000
ENV BETTER_AUTH_URL=$BETTER_AUTH_URL NEXT_OUTPUT=standalone
RUN BETTER_AUTH_SECRET=hanya-dipakai-saat-build npm run build

FROM node:26-alpine AS app
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0
RUN chown node:node /app
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
