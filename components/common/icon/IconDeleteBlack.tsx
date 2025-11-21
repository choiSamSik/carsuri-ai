import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
const DeleteBlack = '/images/icons/etc/icon_delete_black.png';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {}

const IconDeleteBlack: React.FC<Props> = ({ ...props }) => {
  return (
    <button
      className="w-[1.125rem] h-[1.125rem] relative bg-transparent flex items-center justify-center"
      type="button"
      {...props}
    >
      <Image
        className="w-[1.125rem] h-[1.125rem] relative bg-transparent flex items-center justify-center"
        width={18}
        height={18}
        alt="icon_delete_black"
        src={DeleteBlack}
        unoptimized
      />
    </button>
  );
};

export default React.memo(IconDeleteBlack);
