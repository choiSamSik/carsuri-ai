import clsx from 'clsx';
import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
const Back = '/images/icons/etc/icon_navi_back.png';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {}

const IconBack: React.FC<Props> = ({ className = '', ...props }) => {
  return (
    <button
      className={clsx(
        'w-6 h-6 relative bg-transparent flex items-center justify-center',
        className,
      )}
      type="button"
      {...props}
    >
      <Image width={24} height={24} alt="icon_back" src={Back} unoptimized />
    </button>
  );
};

export default React.memo(IconBack);
