# Railway finds this file by itself. It builds the site, checks it, and serves
# the finished files with Caddy. A failed check stops the deploy.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Railway only passes variables to a build that asks for them by name.
ARG CONTACT_EMAIL LINKEDIN_URL SITE_URL RAILWAY_PUBLIC_DOMAIN LAUNCHED
ENV CONTACT_EMAIL=$CONTACT_EMAIL LINKEDIN_URL=$LINKEDIN_URL SITE_URL=$SITE_URL \
    RAILWAY_PUBLIC_DOMAIN=$RAILWAY_PUBLIC_DOMAIN LAUNCHED=$LAUNCHED ASTRO_TELEMETRY_DISABLED=1
RUN npm run build

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv
