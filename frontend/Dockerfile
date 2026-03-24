FROM node:20-alpine

# Set working directory
WORKDIR /app

# Set environment variables for API base URL
# BOTH must be localhost for cookie-based auth to work
ENV NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
ENV API_BASE_URL=http://localhost:8000

# Copy package files
COPY package*.json ./

# Install dependencies (including devDependencies for build)
RUN npm ci

# Copy application code
COPY . .

# Build the application
RUN npm run build

# Expose port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]