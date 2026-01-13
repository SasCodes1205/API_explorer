# Step 1: Use a Node.js base image
FROM node:18-alpine

# Set the working directory
WORKDIR /app

# Step 2: Copy package.json and install dependencies for both frontend and backend
COPY package*.json ./ 

# Install dependencies with legacy-peer-deps to avoid peer dependency issues
RUN npm install --legacy-peer-deps

# Step 3: Copy the entire dist directory
COPY ./dist ./dist

# Step 4: Copy the entire dist directory
COPY ./config ./config

# Step 5: Expose frontend and backend ports
EXPOSE 3000  
EXPOSE 3001 

# Step 6: Install concurrently and serve to run both frontend and backend together
RUN npm install -g concurrently serve --legacy-peer-deps

# Step 7: Start both the frontend and backend simultaneously using concurrently with the start:prod script
CMD concurrently \
    "npm run start:backend:prod" \
    "npm run start:frontend:prod"
