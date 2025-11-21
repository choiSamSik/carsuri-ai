import { headers } from "next/headers";
// 서버컴포넌트에서만 체크함
export const useDeviceCheckServer = () => {
  const ua = headers().get('user-agent') || '';
  function isMobile(userAgent: string) {
    return /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
  }
  return isMobile(ua)
}