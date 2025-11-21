import Image from 'next/image';
import React from 'react';
import src from '@/images/menus/membership/icon_biz_membership.png';

const IconPropertyMembership: React.FC = () => {
  return (
    <Image className="w-8 h-8" width={32} height={32} alt="icon_membership" src={src} unoptimized />
  );
};

export default React.memo(IconPropertyMembership);
