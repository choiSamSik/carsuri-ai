import clsx from 'clsx';
import React from 'react';

type Props = {
  className?: string;
};

const IconSnsNaver: React.FC<Props> = ({ className = '' }) => {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M14.8562 12.56L8.91901 4H4V20H9.15702V11.44L15.081 20H20V4H14.8562V12.56Z"
        className={clsx('fill-[white]', className)}
      />
    </svg>
  );
};

export default React.memo(IconSnsNaver);
