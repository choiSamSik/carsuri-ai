import React from 'react';

type TDirection = 'right' | 'left' | 'top' | 'bottom';

interface Props {
  disabled: boolean;
  direction: TDirection;
}

const getRotationAngle = (direction: TDirection): string => {
  switch (direction) {
    case 'right':
      return 'rotate(0deg)';
    case 'left':
      return 'rotate(180deg)';
    case 'top':
      return 'rotate(-90deg)';
    case 'bottom':
      return 'rotate(90deg)';
    default:
      return 'rotate(0deg)';
  }
};

const IconChevronDouble: React.FC<Props> = ({ disabled, direction }) => {
  const rotationStyle = { transform: getRotationAngle(direction) };

  return (
    <svg
      style={rotationStyle}
      width="14"
      height="12"
      viewBox="0 0 14 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.575 6L0 1.4L1.4 0L7.4 6L1.4 12L0 10.6L4.575 6ZM11.175 6L6.6 1.4L8 0L14 6L8 12L6.6 10.6L11.175 6Z"
        fill={disabled ? '#c6c6c6' : '#6F6F6F'}
      />
    </svg>
  );
};

export default React.memo(IconChevronDouble);
