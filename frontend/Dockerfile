FROM node:20-alpine AS builder 

WORKDIR /app 

COPY package*.json ./
RUN npm ci 

COPY . . 

RUN npm run build 

FROM nginx:alpine 
# Update OS packages to get the latest security patches
RUN apk update && apk upgrade
COPY --from=builder /app/dist /usr/share/nginx/html 

# Create necessary directories and set permissions
RUN mkdir -p /var/cache/nginx /var/run /var/log/nginx && \
    chown -R nginx:nginx /var/cache/nginx /var/run /var/log/nginx /usr/share/nginx/html

# Copy custom nginx config for SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80 
CMD ["nginx", "-g", "daemon off;"]
