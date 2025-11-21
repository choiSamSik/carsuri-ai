import React, { SVGAttributes } from 'react';

interface Props extends SVGAttributes<HTMLOrSVGElement> {}

const IconInvite: React.FC<Props> = ({ ...props }) => {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <mask
        id="mask0_6072_165459"
        style={{
          maskType: 'alpha',
        }}
        maskUnits="userSpaceOnUse"
        x={0}
        y={0}
        width={16}
        height={16}
      >
        <rect width={16} height={16} fill="#D9D9D9" />
      </mask>
      <g mask="url(#mask0_6072_165459)">
        <path
          d="M2.93333 12.9508C2.71111 13.0397 2.5 13.0202 2.3 12.8925C2.1 12.7647 2 12.5786 2 12.3341V9.33413L7.33333 8.00079L2 6.66746V3.66746C2 3.42302 2.1 3.23691 2.3 3.10913C2.5 2.98135 2.71111 2.96191 2.93333 3.05079L13.2 7.38413C13.4778 7.50635 13.6167 7.71191 13.6167 8.00079C13.6167 8.28968 13.4778 8.49524 13.2 8.61746L2.93333 12.9508Z"
          fill="#4D5358"
        />
      </g>
    </svg>
  );
};

export default React.memo(IconInvite);
