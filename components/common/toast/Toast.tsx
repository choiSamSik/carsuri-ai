'use client';

import useIsMobileUrl from '@/hooks/useIsMobileUrl';
import useToastStore from '@/store/toast.store';
import clsx from 'clsx';
import Image from 'next/image';

const className = {
  base: 'fixed z-[1000] bg-opacity-black-60 py-3 px-4 rounded-lg w-[547px] min-h-10 mobile:sm:w-[calc(100%-32px)] flex flex-row items-center justify-center gap-2',

  'top-left': 'top-4 mobile:sm:left-1/2 -mobile:sm:translate-x-1/2',
  'top-right': 'top-4 mobile:sm:left-1/2 -mobile:sm:translate-x-1/2',
  'top-center': 'top-4 left-1/2 -translate-x-1/2',
  'mid-left':
    'bottom-20 mobile:sm:bottom-1/2 -mobile:sm:translate-y-1/2 mobile:sm:left-1/2 -mobile:sm:translate-x-1/2',
  'mid-right':
    'bottom-20 mobile:sm:bottom-1/2 -mobile:sm:translate-y-1/2 mobile:sm:left-1/2 -mobile:sm:translate-x-1/2',
  'mid-center':
    'bottom-20 mobile:sm:bottom-1/2 -mobile:sm:translate-y-1/2 left-1/2 -translate-x-1/2',
  'down-left': 'bottom-20 mobile:sm:left-1/2 -mobile:sm:translate-x-1/2',
  'down-right': 'bottom-20 mobile:sm:left-1/2 -mobile:sm:translate-x-1/2',
  'down-center': 'bottom-20 left-1/2 -translate-x-1/2',
};

const Toast = () => {
  const { toast, position, profileImg } = useToastStore((state) => state);
  const isMobile = useIsMobileUrl();

  if (!toast) return null;

  return (
    <div className={clsx(className.base, className[position], profileImg && 'h-12')}>
      {profileImg && (
        <Image
          width={32}
          height={32}
          src={profileImg}
          alt="프로필 전환 이미지"
          className="w-8 h-8 rounded-xl border border-solid border-opacity-black-10"
        />
      )}
      <p
        className="text-label-sm-default text-text-white text-center"
        dangerouslySetInnerHTML={{ __html: toast }}
      />
    </div>
  );
};

export default Toast;
