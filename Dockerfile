FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json ./
COPY scripts ./scripts
COPY server ./server
COPY web ./web
COPY .openai ./.openai
RUN node scripts/fetch-font.mjs && node scripts/build.mjs
ENV NODE_ENV=production DATA_DIR=/data
EXPOSE 3000
CMD ["node", "scripts/start.mjs"]
