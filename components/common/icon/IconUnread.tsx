import Image from 'next/image';
import React from 'react';
import src from '@/public/icons/icon_alarm_unread.png';

const IconUnread: React.FC = () => {
  return (
    <div className="w-5 h-5 relative">
      <Image
        width={6}
        height={6}
        alt="icon_unread"
        src={src}
        className="absolute left-1 top-1"
        unoptimized
      />
    </div>
  );
};

export default React.memo(IconUnread);
