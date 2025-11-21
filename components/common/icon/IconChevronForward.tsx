import clsx from 'clsx';
import Image from 'next/image';
import React from 'react';
const ChevronForward = '/images/icons/etc/chevron_forward.png';

interface Props {
  className?: string;
}

const IconChevronForward: React.FC<Props> = ({ className = '' }) => {
  return (
    <Image
      className={clsx('w-6 h-6', className)}
      width={24}
      height={24}
      alt="icon_chevron_forward"
      src={ChevronForward}
      unoptimized
    />
  );
};

export default React.memo(IconChevronForward);
