import Image from 'next/image';
import React from 'react';
import src from '@/images/order/icon_function_check.png';

const IconFunctionCheck: React.FC = () => {
  return (
    <Image width={24} height={24} alt="icon_function_check" src={src} unoptimized />
  );
};

export default React.memo(IconFunctionCheck);
