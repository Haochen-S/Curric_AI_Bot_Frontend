# Build stage
FROM node:18 AS builder
WORKDIR /app

COPY package*.json ./
# For reproducible, prefer npm ci in CI/CD
RUN npm ci

COPY . .
RUN npm run build

# Serve stage
FROM nginx:alpine
# Optional: set env
ENV NODE_ENV=production
RUN rm -rf /usr/share/nginx/html/*

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
COPY default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
