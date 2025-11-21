declare interface Window {
  kakao: typeof kakao;
  Android: {
    setAutoLogin: any;
    getAutoLogin: any;
    kakaoLogin: any;
    naverLogin: any;
    getVersionCode: any;
    facebookLogin: any;
    getVersionCode: any;
    goAppDownload: any;
    isApp: any;
    shareRealty: any;
    setLoginAccount: any;
    openLink: (url: string) => void;
  };
  _postIosListener: any;
  webkit: {
    messageHandlers: {
      planetHandler: {
        postMessage: ({ key, value }: { key: string; value: string }) => void;
      };
    };
  };
}

declare namespace NodeJS {
  interface ProcessEnv {
    NEXT_PUBLIC_API_KEY: string;
    NEXT_PUBLIC_API_URL: string;
    NEXT_PUBLIC_BDS_PALANET: string;
    NEXT_PUBLIC_HOST: string;
    NEXT_PUBLIC_KAKAO_APP_KEY: string;
    NEXT_PUBLIC_NAVER_CLIENT_ID: string;
    NAVER_SECRET_KEY: string;
    NEXT_PUBLIC_FACEBOOK_APP_ID: string;
    NEXT_PUBLIC_COMPANY_ID: string;
    NEXT_PUBLIC_KLAT_CLIENT_ID: string;
    PORT: string;
  }
}

declare global {
  interface Window {
    kakao: any;
  }
}

declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

declare module '*.scss' {
  const content: { [className: string]: string };
  export default content;
}