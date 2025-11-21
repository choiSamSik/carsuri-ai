import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
import src from '@/public/icons/icon_cancel_circle.png';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {}

const IconCancelCircle: React.FC<Props> = (props) => {
  return (
    <button
      className={'w-4 h-4 relative bg-transparent flex items-center justify-center'}
      {...props}
    >
      <Image width={16} height={16} alt="icon_cancel" src={src} unoptimized />
    </button>
  );
};

export default React.memo(IconCancelCircle);
