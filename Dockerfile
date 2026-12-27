FROM node:20-slim
WORKDIR /app
RUN npm install -g serve
COPY dist ./dist
EXPOSE 8080
CMD ["serve", "-s", "dist", "-l", "8080"]
