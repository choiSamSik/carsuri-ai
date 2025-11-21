import Image from 'next/image';
import React from 'react';
const img = '/images/icons/etc/icon_arrow_down_sm_w16.png';

const IconArrowDownSm16: React.FC<{ className: string }> = ({ className }) => {
  return (
    <Image
      className={`w-md h-md relative bg-transparent flex items-center justify-center ${className}`} // Combine the passed className with the default classes
      width={16}
      height={16}
      alt="icon_arrow_down"
      src={img}
      unoptimized
    />
  );
};
export default React.memo(IconArrowDownSm16);
