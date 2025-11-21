import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
import src from '@/public/images/icon_navi_modify.png';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {}

const IconModify: React.FC<Props> = (props) => {
  return (
    <button
      className="w-6 h-6 relative bg-transparent flex items-center justify-center"
      type="button"
      {...props}
    >
      <Image width={24} height={24} alt="icon_modify" src={src} unoptimized />
    </button>
  );
};

export default React.memo(IconModify);
