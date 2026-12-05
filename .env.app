# 앱(Capacitor) 빌드용: npm run app:sync 가 vite build --mode app 으로 읽는다
# 앱은 https://localhost 에서 뜬다. 소셜 로그인도 이 주소로 돌아와야 앱 안에서 이어진다
# (카카오·네이버 콘솔에 https://localhost/oauth/{kakao,naver}/redirect 등록 필요)
VITE_OAUTH_URL=https://localhost
# 운영 API. 배포 전 로컬 백엔드로 테스트할 때는 .env.app.local 에서 덮어쓴다
VITE_API_BASE_URL=https://server.smart-fridge.cloud
