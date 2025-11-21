import Cookies from 'universal-cookie';

const cookies = new Cookies();

function getCookie(name:string) {
  return cookies.get(name) === undefined ? null : cookies.get(name);
}

function getBoolCookie(name:string) {
  return cookies.get(name) === undefined ? false : cookies.get(name) === 'true';
}

function setCookie(name:string, value:any, options?:any) {
  return cookies.set(name, value, { ...options, path: '/' });
}


function delCookie(name:string, options?:any) {
  return cookies.remove(name, { ...options, path: '/' });
}

export const useCookie = () => {
  return {
    getCookie,
    setCookie,
    delCookie
  }
}