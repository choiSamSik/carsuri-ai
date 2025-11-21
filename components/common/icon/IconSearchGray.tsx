import clsx from 'clsx';
import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
const Search = '/images/icons/etc/search_gray.png';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {}

const IconSearchGray: React.FC<Props> = ({ ...props }) => {
  return (
    <button
      className={clsx(
        'w-6 h-6 relative bg-transparent flex items-center justify-center',
        props.className,
      )}
      type="button"
      {...props}
    >
      <Image
        className="w-6 h-6"
        width={24}
        height={24}
        alt="icon_search_gray"
        src={Search}
        unoptimized
      />
    </button>
  );
};

export default React.memo(IconSearchGray);
