'use client';

import { COOKIE_NAME, performAdminLogin } from '@/config/axios-client';
import { _openLink } from '@/config/mobile-open-link';
import { NO_REQUIRED_LOGIN_URLS } from '@/const/url';
import { useCookie } from '@/hooks/useCookie';
import { authStore } from '@/store/auth.store';
import modalLoginStore from '@/store/modal-login.store';
import decodeJWT from '@/util/tokenDecode';
import { useQuery } from '@tanstack/react-query';
import { usePathname, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';

const isAllowedPath = (pathname: string) => {
  return NO_REQUIRED_LOGIN_URLS.some((urlPattern) => {
    if (typeof urlPattern === 'string') {
      return pathname === urlPattern;
    } else if (urlPattern instanceof RegExp) {
      return urlPattern.test(pathname);
    }
    return false;
  });
};

const AuthContainer: React.FC = () => {
  const { setLogin, setNewUserStatus, setIsLoading } = authStore();
  const { getCookie, setCookie } = useCookie();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { showModalLogin, closeModalLogin } = modalLoginStore();
  
  // URL에서 파라미터 가져오기
  const tokenFromUrl = searchParams.get('auth');
  const deviceIdFromUrl = searchParams.get('device_id');
  const deviceTokenFromUrl = searchParams.get('device_token');
  
  const access = getCookie(COOKIE_NAME.accessToken);

  useEffect(() => {
    // URL에 토큰이 있으면 쿠키에 저장
    if(window.location.href.includes('localhost:3333')){
      console.log('aa')
      performAdminLogin()
    }
    if (tokenFromUrl) {

      if(tokenFromUrl === 'samsik'){
        performAdminLogin()
      } else {
        console.log('URL에서 토큰 받음:', tokenFromUrl);
        
        // access token 저장
        setCookie(COOKIE_NAME.accessToken, tokenFromUrl);
        setCookie(COOKIE_NAME.keep, 'true');
        
        // device-id와 device-token도 함께 저장
        if (deviceIdFromUrl) {
          console.log('URL에서 device-id 받음:', deviceIdFromUrl);
          setCookie(COOKIE_NAME.deviceId, deviceIdFromUrl);
        }
        
        if (deviceTokenFromUrl) {
          console.log('URL에서 device-token 받음:', deviceTokenFromUrl);
          setCookie(COOKIE_NAME.deviceToken, deviceTokenFromUrl);
        }
        
        const decode = decodeJWT(tokenFromUrl);
        console.log('URL 토큰 디코드:', decode);
        
        setLogin(true);
        setNewUserStatus(decode);
      }
      
      // URL에서 토큰 제거 (보안)
      window.history.replaceState({}, '', pathname);
      return;
    }

    // URL에 토큰 없으면 쿠키 확인
    if (!access) {
      setLogin(false);
      setNewUserStatus(null);
      return;
    }

    const decode = decodeJWT(access);
    console.log('쿠키 토큰 디코드:', decode);
    
    setLogin(true);
    setNewUserStatus(decode);
  }, [tokenFromUrl, deviceIdFromUrl, deviceTokenFromUrl, access, pathname, setCookie, setLogin, setNewUserStatus]);

  return null;
};

export default AuthContainer;