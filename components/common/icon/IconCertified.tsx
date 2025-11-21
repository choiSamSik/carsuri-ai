import Image from 'next/image';
import React from 'react';
import src from '@/public/icons/icon_certified.png';

const IconCertified: React.FC = () => {
  return (
    <div className="w-4 h-4 relative bg-transparent flex items-center justify-center">
      <Image width={14} height={13} alt="icon_certified" src={src} unoptimized />
    </div>
  );
};

export default React.memo(IconCertified);
