import Image from 'next/image';
import React from 'react';
const img = '/images/icons/etc/chevron_forward_gray.png';

const IconChevronForwardGray: React.FC = () => {
  return (
    <Image
      className="w-6 h-6"
      width={24}
      height={24}
      alt="icon_chevron_forward"
      src={img}
      unoptimized
    />
  );
};

export default React.memo(IconChevronForwardGray);
