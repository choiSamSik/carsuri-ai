import Image from 'next/image';
import React from 'react';
import src from '@/images/order/icon_mem_prep_admission.png';

interface Props {
  width : number,
  height : number
}
const IconMemPrepAdmission: React.FC<Props> = ({
  width,
  height,
}) => {
  return (
    <Image width={width} height={height} alt="icon" src={src} unoptimized />
  );
};

export default React.memo(IconMemPrepAdmission);
