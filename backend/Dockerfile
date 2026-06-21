FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
RUN node swagger.js
EXPOSE 4000
CMD ["node", "src/app.js"]
