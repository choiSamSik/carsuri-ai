import Image from 'next/image';
import React from 'react';
const img = '/images/icon_guide_msg.png';

const IconSmile: React.FC = () => {
  return (
    <Image className="w-10 h-10" width={40} height={40} alt="icon_smile" src={img} unoptimized />
  );
};

export default React.memo(IconSmile);
