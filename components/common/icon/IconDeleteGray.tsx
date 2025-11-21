import Image from 'next/image';
import React from 'react';
const DeleteGray = '/images/icons/etc/icon_delete.png';

const IconDeleteGray: React.FC = () => {
  return (
    <Image
      className="w-5 h-5"
      width={20}
      height={20}
      alt="icon_delete_gray"
      src={DeleteGray}
      unoptimized
    />
  );
};

export default React.memo(IconDeleteGray);
