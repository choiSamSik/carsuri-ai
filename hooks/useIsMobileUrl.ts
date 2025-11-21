'use client';
import { usePathname } from 'next/navigation';

const useIsMobileUrl = () => {
  const pathname = usePathname();
  return pathname.startsWith('/m/');
};

export default useIsMobileUrl;
