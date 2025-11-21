import Image from 'next/image';
import React from 'react';
const img = '/images/icons/etc/icon_arrow_down_sm.png';

const IconArrowDownSm: React.FC = () => {
  return (
    <Image className="w-5 h-5" width={20} height={20} alt="icon_arrow_down" src={img} unoptimized />
  );
};

export default React.memo(IconArrowDownSm);
