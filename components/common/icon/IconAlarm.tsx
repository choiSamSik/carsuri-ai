import clsx from 'clsx';
import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
const Alert = '/images/icons/etc/icon_navi_alarm.png';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  updated?: boolean;
}

const IconAlarm: React.FC<Props> = ({ updated, ...props }) => {
  return (
    <button
      className={clsx(
        'w-md h-md relative bg-transparent flex items-center justify-center',
        updated &&
          "after:content-[''] after:absolute after:top-0 after:right-0 after:w-1 after:h-1 after:rounded-[50%] after:bg-red-50 ",
      )}
      type="button"
      {...props}
    >
      <Image width={24} height={24} alt="icon_alarm" src={Alert} unoptimized />
    </button>
  );
};

export default React.memo(IconAlarm);
