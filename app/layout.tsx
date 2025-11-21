import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import { cookies, headers } from 'next/headers';

import './tailwind.css';
import './globals.scss';
import '@/public/scss/default.scss';

import 'dayjs/locale/ko';

import {
  QueryProvider,
  LayoutProvider,
  AuthContainer,
  HistoryContainer,
  ModalContainer,
  ToastContainer,
  VersionCheckContainer,
} from '@/components';


const suit = localFont({
  src: '../public/fonts/SUIT-Variable.woff2',
  display: 'swap',
  weight: '45 920',
  variable: '--font-suit',
});

function isFoldable(userAgent: string): boolean {
  return /(?:Galaxy Z ?Fold|Galaxy Fold)/i.test(userAgent);
}

function isTablet(userAgent: string) {
  // iPad: 'iPad'
  // Android Tablet: 'Android'는 있으나 'Mobile'이 없어야 함.
  // Kindle (e.g. Silk), PlayBook, 단순히 'Tablet' 키워드가 포함된 경우도 태블릿으로 간주
  return /iPad|Android(?!.*Mobile)|Silk|PlayBook|Kindle|Tablet/i.test(userAgent);
}

function isMobile(userAgent: string) {
  return /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
}

export async function generateViewport(): Promise<Viewport> {
  const ua = headers().get('user-agent') || '';
  const foldable = isFoldable(ua);

  if (foldable) {
    return {
      width: 'device-width',
      initialScale: 1.0,
      maximumScale: 1.0,
      userScalable: false,
      viewportFit: 'cover',
    } as Viewport;
  }

  const tablet = isTablet(ua);

  return {
    width: 'device-width',
    initialScale: 1.0,
    maximumScale: 1.0,
    userScalable: false,
  };
}

export const metadata: Metadata = {
  title: '카수리GPT',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  
  const KAKAO_SDK_URL = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${process.env.NEXT_PUBLIC_KAKAO_APP_KEY}&libraries=services,drawing&autoload=false`;
  const ua = headers().get('user-agent') || '';
  const mobile = isMobile(ua);
  const cookieStore = cookies();  
  
  return (
    <html lang="ko-KR" className={`${suit.variable} font-suit`}>
      {/* <head>
        <Script src={KAKAO_SDK_URL} strategy="beforeInteractive" />
      </head> */}
      <body className={mobile ? 'mobile' : ''}>
        <QueryProvider>
          <LayoutProvider>{children}</LayoutProvider>
          <ModalContainer /> 
          <AuthContainer />
          {/*<ToastContainer />
          <HistoryContainer />
          <PreloadContainer />
          <VersionCheckContainer /> */}
        </QueryProvider>
      </body>
    </html>
  );
}
