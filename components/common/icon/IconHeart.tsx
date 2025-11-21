import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';
import src_inactive from '@/public/icons/icon_heart_inactive.png';
import src_active from '@/public/icons/icon_heart_active.png';
import src_inactive_dark from '@/public/icons/icon_dislike.png';
import src_active_dark from '@/public/icons/icon_like.png';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  colorType?: 'light' | 'dark';
}

const IconHeart: React.FC<Props> = ({ active, colorType = 'light', onClick, ...props }) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onClick?.(e);
  };

  return (
    <button
      className={clsx(
        'w-6 h-6 relative bg-transparent flex items-center justify-center',
        'icon_heart',
        active && 'animate-grow-rotate',
      )}
      onClick={handleClick}
      type="button"
      {...props}
    >
      {colorType === 'light' && active ? (
        <Image
          width={24}
          height={24}
          style={{ width: 24, height: 24 }}
          alt="icon_heart"
          src={src_active}
          unoptimized
        />
      ) : colorType === 'light' && !active ? (
        <Image
          width={24}
          height={24}
          style={{ width: 24, height: 24 }}
          alt="icon_heart"
          src={src_inactive}
          unoptimized
        />
      ) : colorType === 'dark' && active ? (
        <Image
          width={24}
          height={24}
          style={{ width: 24, height: 24 }}
          alt="icon_heart"
          src={src_active_dark}
          unoptimized
        />
      ) : (
        <Image
          width={24}
          height={24}
          style={{ width: 24, height: 24 }}
          alt="icon_heart"
          src={src_inactive_dark}
          unoptimized
        />
      )}
    </button>
  );
};

export default IconHeart;
