import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
}

const IconKebab: React.FC<Props> = ({ size = 'lg', ...props }) => {
  const imageProps = {
    sm: { width: 16, height: 16, src: '/images/icon_navi_more_sm.png' },
    md: { width: 20, height: 20, src: '/images/icon_navi_more_md.png' },
    lg: { width: 24, height: 24, src: '/images/icon_navi_more.png' },
  };

  const buttonSizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <button
      className={clsx(
        'bg-transparent flex flex-col items-center justify-center',
        buttonSizeClasses,
      )}
      {...props}
    >
      <Image
        width={imageProps[size].width}
        height={imageProps[size].height}
        alt="icon_kebab"
        src={imageProps[size].src}
        unoptimized
      />
    </button>
  );
};

export default React.memo(IconKebab);
