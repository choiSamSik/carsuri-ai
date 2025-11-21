import { BASE_URL } from './base.url';

export const NO_REQUIRED_LOGIN_URLS: (string | RegExp)[] = [
  /** Auth */
  BASE_URL.auth.sns.default(),
  `/m${BASE_URL.auth.sns.default()}`,
  BASE_URL.auth.join.default(),
  `/m${BASE_URL.auth.join.default()}`,
  BASE_URL.auth.create.default(),
  `/m${BASE_URL.auth.create.default()}`,
  BASE_URL.auth.find.default(),
  `/m${BASE_URL.auth.find.default()}`,
  BASE_URL.auth.create.finish(),
  `/m${BASE_URL.auth.create.finish()}`,

  /** 더보기 메뉴 */
];

export const NO_REQUIRED_CERT_URLS = [...NO_REQUIRED_LOGIN_URLS];

export const NO_REQUIRED_MOBILE_PATH_URLS = [...NO_REQUIRED_LOGIN_URLS];
