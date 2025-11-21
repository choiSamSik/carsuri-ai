import Image from 'next/image';
import React from 'react';
import src1 from '@/public/icons/icon_defend_check_primary.png';
import src2 from '@/public/icons/icon_defend_check_blue.png';
import src3 from '@/public/icons/icon_defend_red.png';

interface Props {
  type: 'primary' | 'blue' | 'red';
}

const IconDefendCheck: React.FC<Props> = ({ type }) => {
  return (
    <div className="w-4 h-4 relative bg-transparent flex items-center justify-center">
      {type === 'primary' && (
        <Image width={16} height={16} alt="icon_defend" src={src1} unoptimized />
      )}
      {type === 'blue' && <Image width={16} height={16} alt="icon_defend" src={src2} unoptimized />}
      {type === 'red' && <Image width={16} height={16} alt="icon_defend" src={src3} unoptimized />}
    </div>
  );
};

export default React.memo(IconDefendCheck);
