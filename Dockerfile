FROM node:18-slim

WORKDIR /app

# Install system dependencies for canvas and other libraries if needed
RUN apt-get update && apt-get install -y \
    ffmpeg \
    imagemagick \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm install --omit=dev --legacy-peer-deps

COPY . .

# Build the frontend and backend
RUN npm run build

EXPOSE 5000

CMD ["npm", "start"]
