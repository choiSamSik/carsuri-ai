import Image from 'next/image';
import React from 'react';
import src from '@/public/icons/icon_check.png';

const IconCheck: React.FC = () => {
  return (
    <div className="w-5 h-5 relative bg-transparent flex items-center justify-center">
      <Image width={12.89} height={9.35} alt="icon_cancel" src={src} unoptimized />
    </div>
  );
};

export default React.memo(IconCheck);
