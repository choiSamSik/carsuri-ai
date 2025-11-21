import Image from 'next/image';
import React from 'react';
import Calendar from '@/public/icons/icon_calendar.png';

const IconCalendar: React.FC = () => {
  return (
    <div className="w-6 h-6 relative bg-transparent flex items-center justify-center">
      <Image width={18} height={20} alt="icon_calendar" src={Calendar} unoptimized />
    </div>
  );
};

export default React.memo(IconCalendar);
