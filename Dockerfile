FROM mcr.microsoft.com/playwright:v1.65.2-jammy
WORKDIR /app
ENV CI=true
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npx", "playwright", "test", "--grep", "@functional", "--project=chromium"]