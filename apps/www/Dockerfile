# Build context is the repository root (pnpm workspace).
# Coolify: Build Pack "Dockerfile", Base Directory "/", Dockerfile Location "/apps/www/Dockerfile", Ports Exposes "80".

FROM node:26-alpine AS build
WORKDIR /repo

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
# Node 25+ no longer ships corepack, so install the pnpm version pinned in package.json#packageManager
RUN npm install -g "$(node -p "require('./package.json').packageManager")"

COPY apps/www/package.json apps/www/
COPY packages/creanote/package.json packages/creanote/
RUN pnpm install --frozen-lockfile --filter www

COPY apps/www apps/www
RUN pnpm --filter www build

FROM nginx:stable-alpine
COPY apps/www/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /repo/apps/www/dist /usr/share/nginx/html
EXPOSE 80
