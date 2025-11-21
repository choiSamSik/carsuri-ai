import Image from 'next/image';
import React from 'react';
const Search = '/images/icons/etc/search.png';

const IconSearch: React.FC = () => {
  return (
    <Image className="w-5 h-5" width={20} height={20} alt="icon_search" src={Search} unoptimized />
  );
};

export default React.memo(IconSearch);
