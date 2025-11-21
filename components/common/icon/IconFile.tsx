import Image from 'next/image';
import React, { ButtonHTMLAttributes } from 'react';
const IconDefault = '/icons/icon_file_default.png';
const IconPdf = '/icons/icon_file_pdf.png';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  iconType: 'default' | 'pdf';
}

const IconFile: React.FC<Props> = ({ iconType, ...props }) => {
  const iconSrc = iconType === 'pdf' ? IconPdf : IconDefault;

  return (
    <button className="w-8 h-8" type="button" {...props}>
      <Image
        width={32}
        height={32}
        alt="icon_file_default"
        className="w-8 h-8"
        src={iconSrc}
        unoptimized
      />
    </button>
  );
};

export default React.memo(IconFile);
