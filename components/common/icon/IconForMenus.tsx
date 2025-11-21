import Image from 'next/image';
import React from 'react';

const IconForMenus: React.FC<{ iconPath: string }> = ({ iconPath }) => {
  const image = `/images/menus/${iconPath}.png`;

  return <Image width={28} height={28} alt="icon_menu" src={image} unoptimized />;
};

export default React.memo(IconForMenus);
