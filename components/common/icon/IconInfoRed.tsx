import Image from 'next/image';
import React from 'react';
const Icon = '/images/icons/etc/info_red.png';

const IconInfoRed: React.FC = () => {
  return (
    <Image className="w-5 h-5" width={20} height={20} alt="icon_info_red" src={Icon} unoptimized />
  );
};

export default React.memo(IconInfoRed);
