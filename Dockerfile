FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json server.mjs ./
COPY scripts/ scripts/
COPY web/ web/
COPY worker/ worker/
RUN npm run build
ENV NODE_ENV=production PORT=8080
EXPOSE 8080
USER node
CMD ["node", "server.mjs"]
