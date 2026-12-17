# Build Angular app
FROM node:24 AS build
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

# Serve app using nginx
FROM nginx:alpine

COPY --from=build /app/dist/AngularApp/browser /usr/share/nginx/html
EXPOSE 4200