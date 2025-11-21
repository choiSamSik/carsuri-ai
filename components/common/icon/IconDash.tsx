import Image from 'next/image';
import React from 'react';
const img = '/images/icons/etc/icon_dash.png';

const IconDash: React.FC = () => {
  return <Image className="w-6 h-6" width={24} height={24} alt="icon_dash" src={img} unoptimized />;
};

export default React.memo(IconDash);
