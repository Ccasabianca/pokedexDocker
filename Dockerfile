FROM node:20-alpine

WORKDIR /usr/src/app

# Installation des dépendances
COPY package.json ./
RUN npm install

COPY . .

EXPOSE 3001

CMD ["npm", "run", "dev"]
