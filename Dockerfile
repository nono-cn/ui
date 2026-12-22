# The tag must match the playwright version in package.json.
FROM mcr.microsoft.com/playwright:v1.65.0-noble

WORKDIR /work

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

CMD ["npm", "test"]
