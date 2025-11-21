import Image from 'next/image';
import React from 'react';
import src from '@/public/icons/icon_company.png';

const IconCompany: React.FC = () => {
  return <Image width={18} height={18} alt="icon-company" src={src} unoptimized />;
};

export default React.memo(IconCompany);
