import React from 'react';

type Props = {
  className?: string;
};

const IconSnsFacebookPc: React.FC<Props> = ({ className = '' }) => {
  return (
    <svg
      width="24"
      height="25"
      viewBox="0 0 24 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M16.9309 13.1669L17.4829 9.57457H14.0374V7.24333C14.0374 6.25955 14.5188 5.30194 16.0624 5.30194H17.6294V2.24333C17.6294 2.24333 16.2062 2 14.8485 2C12.0099 2 10.1551 3.72161 10.1551 6.83516V9.57195H7V13.1643H10.1551V21.8482C10.7882 21.9477 11.437 22 12.0963 22C12.7555 22 13.4043 21.9477 14.0374 21.8482V13.1643H16.9335L16.9309 13.1669Z"
        fill="white"
      />
    </svg>
  );
};

export default React.memo(IconSnsFacebookPc);
