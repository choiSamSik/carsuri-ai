import React from 'react';

type Props = {
  className?: string;
};

const IconArrowRight20: React.FC<Props> = ({ className = '' }) => {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10.4974 10L6.66406 6.16667L7.83073 5L12.8307 10L7.83073 15L6.66406 13.8333L10.4974 10Z" fill="#6F6F6F"/>
    </svg>
  );
};

export default React.memo(IconArrowRight20);
