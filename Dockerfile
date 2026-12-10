FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY dist/index.js ./dist/index.js
RUN chmod +x ./dist/index.js
ENTRYPOINT ["node", "/app/dist/index.js"]
