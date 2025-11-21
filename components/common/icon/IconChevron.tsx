import clsx from 'clsx';
import React from 'react';

type TDirection = 'right' | 'left' | 'top' | 'bottom';

interface Props {
  disabled?: boolean;
  direction: TDirection;
  className?: string;
  classNameBox?: string;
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

const IconChevron: React.FC<Props> = ({
  disabled,
  direction,
  className = '',
  classNameBox = '',
}) => {
  const rotationStyle = { transform: getRotationAngle(direction) };

  return (
    <div className={clsx('flex flex-col items-center justify-center', classNameBox)}>
      <svg
        style={rotationStyle}
        width="8"
        height="12"
        viewBox="0 0 8 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4.6 6L0 1.4L1.4 0L7.4 6L1.4 12L0 10.6L4.6 6Z"
          fill={disabled ? '#C6C6C6' : '#6F6F6F'}
          className={className}
        />
      </svg>
    </div>
  );
};

export default React.memo(IconChevron);
