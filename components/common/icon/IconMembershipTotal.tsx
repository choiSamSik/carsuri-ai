import Image from 'next/image';
import React from 'react';
import src from '@/images/menus/membership/icon_total_membership.png';

const IconMembershipTotal: React.FC = () => {
  return (
    <Image className="w-8 h-8" width={32} height={32} alt="icon_membership_total" src={src} unoptimized />
  );
};

export default React.memo(IconMembershipTotal);
