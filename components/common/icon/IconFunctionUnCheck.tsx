import Image from 'next/image';
import React from 'react';
import src from '@/images/order/icon_function_uncheck.png';

const IconFunctionUnCheck: React.FC = () => {
  return (
    <Image width={24} height={24} alt="icon_function_uncheck" src={src} unoptimized />
  );
};

export default React.memo(IconFunctionUnCheck);
