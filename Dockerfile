# Stage 1: build Next.js app
FROM node:20-alpine AS builder
WORKDIR /app

# install dependencies
COPY package*.json ./
RUN npm ci

# copy source code & build
COPY . .
RUN npm run build

# Stage 2: production image
FROM node:20-alpine
WORKDIR /app

ENV NODE_ENV=production

# copy built app from builder
COPY --from=builder /app ./

EXPOSE 3000

CMD ["npm", "start"]