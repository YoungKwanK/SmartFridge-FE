// 소셜 로그인 인가 화면으로 보내는 공용 유틸
// 로그인 화면 버튼과, 다른 소셜 계정으로 가입된 이메일일 때 "기존 제공자로 계속하기" 버튼이 함께 쓴다

import { Capacitor } from '@capacitor/core';

// 웹은 VITE_OAUTH_URL이 사이트 주소, 앱(Capacitor)은 https://localhost 라서 로그인 후 앱 안으로 돌아온다
export const socialRedirectUrl = (provider) => `${import.meta.env.VITE_OAUTH_URL}/oauth/${provider}/redirect`;
const redirectUrl = socialRedirectUrl;

// 구글은 앱 WebView 안의 로그인을 막는다(disallowed_useragent). 네이티브 로그인을 붙이기 전까지 앱에서는 막아 둔다
export const isSocialLoginSupported = (provider) => !(provider === 'google' && Capacitor.isNativePlatform());
export const UNSUPPORTED_IN_APP_MESSAGE = '앱에서는 아직 Google 로그인을 지원하지 않아요. 카카오나 네이버로 로그인해 주세요.';

const PROVIDERS = {
  google: {
    authUrl: 'https://accounts.google.com/o/oauth2/auth',
    clientId: '135548742889-hvh4kecrrcetaqv8dla9uggr483fukll.apps.googleusercontent.com',
    scope: 'openid email profile'
  },
  kakao: {
    authUrl: 'https://kauth.kakao.com/oauth/authorize',
    clientId: '1db026f5c4d2e11d7e597cdd4488d193'
  },
  naver: {
    authUrl: 'https://nid.naver.com/oauth2.0/authorize',
    clientId: 'GbQ_01jKVCMgOVze1pio'
  }
};

export const isSocialProvider = (provider) => Object.prototype.hasOwnProperty.call(PROVIDERS, provider);

export const buildSocialAuthUrl = (provider) => {
  const config = PROVIDERS[provider];
  if (!config) {
    throw new Error(`지원하지 않는 소셜 로그인입니다: ${provider}`);
  }
  let url = `${config.authUrl}?client_id=${config.clientId}&redirect_uri=${redirectUrl(provider)}&response_type=code`;
  if (config.scope) {
    url += `&scope=${config.scope}`;
  }
  return url;
};

export const startSocialLogin = (provider) => {
  if (!isSocialLoginSupported(provider)) {
    throw new Error(UNSUPPORTED_IN_APP_MESSAGE);
  }
  window.location.href = buildSocialAuthUrl(provider);
};
