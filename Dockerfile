FROM node:18-alpine AS base

WORKDIR /app

COPY ./ /app

RUN npm install -g serve

RUN yarn install

RUN yarn build

CMD ["npx", "serve", "build/"]

EXPOSE 3000

ENV PORT 3000