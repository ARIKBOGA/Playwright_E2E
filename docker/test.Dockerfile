FROM node:20-bullseye
WORKDIR /usr/src/app
COPY package.json package-lock.json* ./
RUN npm ci --production=false
COPY . .
RUN npx playwright install --with-deps
CMD ["npm", "test"]
