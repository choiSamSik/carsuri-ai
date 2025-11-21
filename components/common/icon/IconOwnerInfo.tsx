import Image from 'next/image';
import React from 'react';
import src from '@/images/icons/etc/icon_owner_info.png';
import clsx from 'clsx';

interface Props {
  className?: string;
}

const IconOwnerInfo: React.FC<Props> = ({ className = '' }) => {
  return (
    <div className={clsx('w-7 h-7 relative', className)}>
      <Image width={28} height={28} alt="icon owner info" src={src} unoptimized />
    </div>
  );
};

export default React.memo(IconOwnerInfo);
