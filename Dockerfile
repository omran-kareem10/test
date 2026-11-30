FROM node:20-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --chown=node:node . .
RUN npm install --omit=dev && npm cache clean --force
USER node
EXPOSE 3000
CMD ["node", "src/server.js"]
