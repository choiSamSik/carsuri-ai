import Image from 'next/image';
import React from 'react';
import img from '@/images/menus/icon_list_biz_set.png';

const IconSetting: React.FC = () => {
  return (
    <Image className="w-6 h-6" width={14} height={14} alt="icon_setting" src={img} unoptimized />
  );
};

export default React.memo(IconSetting);
