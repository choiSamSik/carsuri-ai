import clsx from 'clsx';
import Image from 'next/image';
import React from 'react';
const img = '/images/icons/etc/icon_arrow_down.png';
const imgWhite = '/images/icons/etc/icon_arrow_down_white.png';

interface Props {
  className?: string;
  white?: boolean;
}

const IconArrowDown: React.FC<Props> = ({ className = '', white }) => {
  return (
    <Image
      className={clsx('w-6 h-6', className)}
      width={24}
      height={24}
      alt="icon_arrow_down"
      src={white ? imgWhite : img}
      unoptimized
    />
  );
};

export default React.memo(IconArrowDown);
