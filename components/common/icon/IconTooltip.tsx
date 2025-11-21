import Image from 'next/image';
import React from 'react';
const img = '/images/icons/etc/icon_tooltip.png';

const IconTooltip: React.FC = (props, ref) => {
  return (
    <Image
      ref={ref}
      className="w-6 h-6"
      width={24}
      height={24}
      alt="icon_tooltip"
      src={img}
      {...props}
      unoptimized
    />
  );
};

export default React.memo(IconTooltip);
