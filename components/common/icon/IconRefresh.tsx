import Image from 'next/image';
import React from 'react';
import src from '@/public/icons/icon_refresh.png';

const IconRefresh: React.FC = () => {
  return <Image width={16} height={16} alt="icon_refresh" src={src} unoptimized />;
};

export default React.memo(IconRefresh);
