import React from 'react';

type Props = {
  className?: string;
};

const IconSend: React.FC<Props> = ({ className = '' }) => {
  return (
    <svg
      width={28}
      height={28}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M5.13333 22.6629C4.74444 22.8185 4.375 22.7844 4.025 22.5608C3.675 22.3372 3.5 22.0115 3.5 21.5837V16.3337L12.8333 14.0004L3.5 11.6671V6.41708C3.5 5.9893 3.675 5.66361 4.025 5.44C4.375 5.21639 4.74444 5.18236 5.13333 5.33791L23.1 12.9212C23.5861 13.1351 23.8292 13.4949 23.8292 14.0004C23.8292 14.506 23.5861 14.8657 23.1 15.0796L5.13333 22.6629Z"
        // fill="#C6C6C6"
      />
    </svg>
  );
};

export default React.memo(IconSend);
