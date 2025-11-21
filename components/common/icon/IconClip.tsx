import Image from 'next/image';
import React from 'react';
import src from '@/public/icons/icon_clip.png';

const IconClip: React.FC = () => {
  return <Image width={12} height={20} alt="icon_clip" src={src} unoptimized />;
};

export default React.memo(IconClip);
