FROM node:22

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

COPY ./certs ./certs

EXPOSE 4000
CMD ["npm", "run", "dev"]