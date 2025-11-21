import axios from 'axios';
import { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';

export const createServerSideFetcher = (cookieStore: ReadonlyRequestCookies) => {
  const accessToken = cookieStore.get('auth-token')?.value;
  const deviceToken = cookieStore.get('device-token')?.value;

  const serverFetcher = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {
      'Content-Type': 'application/json',
      'device-token': deviceToken,
      'access_token': accessToken || '', // Authorization이 아니라 access_token
    },
    timeout: 15 * 1000,
    validateStatus: (status) => status === 200,
  });

  // response interceptor 추가 (axios-client처럼)
  serverFetcher.interceptors.response.use(
    (response) => {
      if (response.data) {
        if (response.data.data !== undefined) {
          response.data = response.data.data;
        }
      }
      return response;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  return serverFetcher;
};