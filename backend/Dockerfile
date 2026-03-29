# Stage 1: Build and patch dependencies
# This stage creates a patched set of dependencies
FROM node:20-alpine AS patcher
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
# Forcefully find and remove all instances of cross-spawn, then reinstall the secure version
RUN find ./node_modules -type d -name "cross-spawn" -exec rm -rf {} + && npm i cross-spawn@7.0.5


# Stage 2: Create the final, clean production image
FROM node:20-alpine
WORKDIR /app

# Copy patched dependencies and the updated package files from the patcher stage
COPY --from=patcher /app/node_modules ./node_modules
COPY --from=patcher /app/package*.json ./

# Copy the rest of your application source code
# This will overwrite the package.json with the original one, but that's fine
# as the patched node_modules and lock file are already in place.
COPY . .

RUN adduser -S appuser
USER appuser

ENV NODE_ENV=production
EXPOSE 5001

CMD ["npm", "start"]
