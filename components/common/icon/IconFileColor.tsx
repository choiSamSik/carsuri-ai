import clsx from 'clsx';
import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
const FileColor = '/images/icons/etc/icon_file_color.png';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {}

const IconFileColor: React.FC<Props> = ({ ...props }) => {
  return (
    <button
      className="w-8 h-8 relative bg-transparent flex items-center justify-center"
      type="button"
      {...props}
    >
      <Image width={32} height={32} alt="icon_alarm" src={FileColor} unoptimized />
    </button>
  );
};

export default React.memo(IconFileColor);
