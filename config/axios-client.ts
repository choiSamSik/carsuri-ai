import axios from 'axios';
import { authStore } from '@/store/auth.store';
import { useCookie } from '@/hooks/useCookie'
import { osName, osVersion } from 'react-device-detect';
import { v4 as uuidv4 } from 'uuid';

// 상수 정의
const DEVICE_TYPE = 'WEB';
const OS = osName + ' ' + osVersion;
const USERNAME = 'samsik@carang.co.kr';
const PASSWORD = 'samsik';
const {setCookie, getCookie, delCookie} = useCookie();

export const fetcher = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { 'Content-type': 'application/json' },
  timeout: 15 * 1000,
  validateStatus: (status) => status === 200,  
});

export const COOKIE_NAME = Object.freeze({
  deviceId: 'device-id',
  deviceToken: 'device-token',
  accessToken: 'auth-token',
  keep: 'keep-login',
});

let isRefreshing = false;
type FailedQueueItem = {
  resolve: (token: string | null) => void;
  reject: (error: TypeError | unknown | null) => void;
};
let failedQueue: FailedQueueItem[] = [];

function processQueue(error: TypeError | unknown | null, token: string | null = null) {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
}

// Device ID 등록
const registDeviceId = async () => {
  const response = await axios.post(
    `${process.env.NEXT_PUBLIC_API_URL}/devices/v1/admins`,
    {
      id: uuidv4(),
      type: DEVICE_TYPE,
      appPackage: 'kr.co.carsuri.admin',
      os: OS,
      appVersion: '1',
      fcmNotify: 'true',
    },
  );
  return response;
};

// Device Token 발급
const getDeviceToken = async (deviceId: string) => {
  const response = await axios.post(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/v1/devices/admins`,
    new URLSearchParams({
      'device-id': deviceId,
      'device-type': DEVICE_TYPE,
    }),
    {
      headers: { 'content-type': 'application/x-www-form-urlencoded' }
    }
  );
  return response;
};

// Device 초기화
const initializeDevice = async () => {
  let deviceId = getCookie(COOKIE_NAME.deviceId);
  
  if (!deviceId) {
    const res = await registDeviceId();
    deviceId = res.data.data.id;
    if(deviceId) setCookie(COOKIE_NAME.deviceId, deviceId);
  }

  let deviceToken = getCookie(COOKIE_NAME.deviceToken);
  
  if (!deviceToken && deviceId) {
    const res = await getDeviceToken(deviceId);
    console.log(res);
    deviceToken = res.data.token;
    if(deviceToken) setCookie(COOKIE_NAME.deviceToken, deviceToken);
  }

  return { deviceId, deviceToken };
};

// 관리자 로그인
const adminLogin = async (deviceToken: string) => {
  const response = await axios.post(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/v1/admins`,
    new URLSearchParams({
      'device-token': deviceToken,
      username: USERNAME,
      password: PASSWORD,
    }),
    {
      headers: { 'content-type': 'application/x-www-form-urlencoded' }
    }
  );
  return response;
};

// 리프레시 토큰
const reissue = async (deviceToken: string, userToken: string) => {
  const response = await axios.post(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/v1/refresh`,
    new URLSearchParams({
      'device-token': deviceToken,
      'user-token': userToken, // 웃기게 이게 액세스토큰임
    }),
    {
      headers: { 'content-type': 'application/x-www-form-urlencoded' }
    }
  );

  if (!response.data) {
    throw new Error('Token reissue failed');
  }

  return response;
};

fetcher.interceptors.request.use(
  async (config) => {
    // Device 초기화
    await initializeDevice();
    
    let accessToken = getCookie(COOKIE_NAME.accessToken);

    if (!accessToken) {
      return config;
    }

    // 토큰 만료 체크는 생략 (서버에서 401로 판단)
    config.headers['access_token'] = accessToken;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

fetcher.interceptors.response.use(
  (response) => {
    if (response.data) {
      if (response.data.data !== undefined) {
        response.data = response.data.data;
      }
    }
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // 401 에러 && 재시도 안했을 때
    if (error.response?.status === 401 && !originalRequest._retry) {
      
      // Keep login이 false면 로그아웃
      if (!getCookie(COOKIE_NAME.keep)) {
        delCookie(COOKIE_NAME.deviceId);
        delCookie(COOKIE_NAME.deviceToken);
        delCookie(COOKIE_NAME.accessToken);
        authStore.getState().setLogin(false);
        return Promise.reject(error);
      }

      if (!isRefreshing) {
        isRefreshing = true;
        originalRequest._retry = true;

        try {
          const deviceToken = getCookie(COOKIE_NAME.deviceToken);
          const userToken = getCookie(COOKIE_NAME.accessToken);

          if (!deviceToken || !userToken) {
            throw new Error('Missing tokens for refresh');
          }

          const response = await reissue(deviceToken, userToken);
          const reissuedToken = response.data.token;

          if (!reissuedToken) {
            throw new Error('No token received');
          }

          setCookie(COOKIE_NAME.accessToken, reissuedToken);

          // 수정: Authorization → access_token
          originalRequest.headers['access_token'] = reissuedToken;

          processQueue(null, reissuedToken);
          isRefreshing = false;
          
          return fetcher(originalRequest);
        } catch (err) {
          isRefreshing = false;
          processQueue(err, null);
          
          // 리프레시 실패시 로그아웃
          delCookie(COOKIE_NAME.deviceId);
          delCookie(COOKIE_NAME.deviceToken); 
          delCookie(COOKIE_NAME.accessToken);
          delCookie(COOKIE_NAME.keep);
          authStore.getState().setLogin(false);
          
          return Promise.reject(err);
        }
      } else {
        // 이미 리프레시 중이면 대기
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string | null) => {
              originalRequest.headers['access_token'] = token;
              resolve(fetcher(originalRequest));
            },
            reject: (err: TypeError | null | unknown) => {
              reject(err);
            },
          });
        });
      }
    }

    return Promise.reject(error);
  }
);


// 관리자 로그인 함수
export const performAdminLogin = async () => {
  try {
    const { deviceToken } = await initializeDevice();
    if (!deviceToken) {
      throw new Error('Failed to initialize device token');
    }
    
    const loginRes = await adminLogin(deviceToken);
    console.log(loginRes)
    const accessToken = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJjYXJzdXJpIiwiaWF0IjoxNzUwNDA5MTk0LCJhZ2VudC1pZCI6InJ1bm9pbCIsInJvbGUiOiJST0xFX0RFVklDRSIsImRldmljZS10eXBlIjoiV0VCIiwiZGV2aWNlLWlkIjoiV0VCY21jNGtmdWZxaG84OXBzODBhdjE4ZjdhNyJ9.AiYhaQnX7eAJnhlj6fLG13i55F_j2-PsBxQ49KQ6OJE'
    
    setCookie(COOKIE_NAME.accessToken, accessToken);
    setCookie(COOKIE_NAME.keep, 'true');
    authStore.getState().setLogin(true);
    
    return loginRes;
  } catch (error) {
    console.error('Admin login failed:', error);
    throw error;
  }
};

export const performLogout = () => {
  delCookie(COOKIE_NAME.deviceId);
  delCookie(COOKIE_NAME.deviceToken);
  delCookie(COOKIE_NAME.accessToken);
  delCookie(COOKIE_NAME.keep);
  authStore.getState().setLogin(false);
};