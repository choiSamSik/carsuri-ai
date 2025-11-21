import React, { type SVGAttributes } from 'react';

interface Props extends SVGAttributes<HTMLOrSVGElement> {}

const IconDot: React.FC<Props> = ({ className = '', ...props }) => {
  return (
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle cx={12} cy={12} r={2} fill="#6F6F6F" />
    </svg>
  );
};

export default React.memo(IconDot);
