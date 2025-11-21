import Image from 'next/image';
import React from 'react';
import src from '@/images/order/icon_mem_prep_action_key.png';

interface Props {
  width : number,
  height : number
}
const IconMemPrepActionKey: React.FC<Props> = ({
  width,
  height
}) => {
  return (
    <Image width={width} height={height} alt="icon" src={src} unoptimized />
  );
};

export default React.memo(IconMemPrepActionKey);
