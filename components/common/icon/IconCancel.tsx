import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
const Cancel = '/images/icons/etc/icon_cancel.png';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {}

const IconCancel: React.FC<Props> = (props) => {
  return (
    <button
      className={'w-6 h-6 relative bg-transparent flex items-center justify-center'}
      type="button"
      {...props}
    >
      <Image width={24} height={24} alt="icon_cancel" src={Cancel} unoptimized />
    </button>
  );
};

export default React.memo(IconCancel);
