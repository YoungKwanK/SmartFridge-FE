# 1단계: Vue 빌드 (dist 폴더 생성)
FROM node:24-slim AS build
WORKDIR /app

# 의존성만 먼저 설치해 코드가 바뀌어도 이 층은 캐시를 쓴다
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Vite는 VITE_ 변수를 빌드할 때 코드에 넣는다. CI가 --build-arg로 운영 주소를 넘긴다
ARG VITE_API_BASE_URL
ARG VITE_OAUTH_URL
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL \
    VITE_OAUTH_URL=$VITE_OAUTH_URL
RUN npm run build

# 2단계: 실행. root가 아닌 사용자로 8080에서 듣는 nginx에 빌드 결과만 담는다
FROM nginxinc/nginx-unprivileged:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
