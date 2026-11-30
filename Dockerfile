FROM node:14
WORKDIR /app
COPY . .
ENV JWT_SECRET=secret123
RUN npm install
EXPOSE 3000
CMD ["node", "src/server.js"]
