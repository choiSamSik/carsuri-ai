import Image from 'next/image';
import React from 'react';
const Icon = '/images/icons/etc/check_white.png';

const IconCheckWhite: React.FC = () => {
  return (
    <Image className="w-6 h-6" width={24} height={24} alt="icon_check" src={Icon} unoptimized />
  );
};

export default React.memo(IconCheckWhite);
