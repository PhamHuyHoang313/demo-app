FROM node:22-alpine

EXPOSE 3000

WORKDIR /app

COPY package.json package-lock.json .

RUN npm install

COPY . .

CMD ["npm", "run", "start"]