import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
import src from '@/public/icons/icon_link.png';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {}

const IconLink: React.FC<Props> = (props) => {
  return (
    <button
      className="w-6 h-6 relative bg-transparent flex items-center justify-center"
      type="button"
      {...props}
    >
      <Image width={20} height={20} alt="icon_link" src={src} unoptimized />
    </button>
  );
};

export default React.memo(IconLink);
