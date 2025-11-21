import Image from 'next/image';
import React from 'react';
import src from '@/public/icons/icon_edit_square.png';

const IconEditSquare: React.FC = () => {
  return (
    <i className="w-5 h-5 flex items-start justify-center">
      <Image width={16.67} height={16.69} alt="icon-edit-square" src={src} unoptimized />
    </i>
  );
};

export default React.memo(IconEditSquare);
