FROM node:18-slim

WORKDIR /app

# Install system dependencies for bot features (ffmpeg, webp, etc.)
RUN apt-get update && apt-get install -y \
    ffmpeg \
    imagemagick \
    webp \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
# Install all dependencies including dev for the build step
RUN npm install --legacy-peer-deps

COPY . .

# Build the frontend and backend
RUN npm run build

# Clean up dev dependencies to save space
RUN npm prune --omit=dev

ENV PORT=5000
ENV NODE_ENV=production

EXPOSE 5000

# Start the dashboard server which also manages the bot
CMD ["npm", "start"]
