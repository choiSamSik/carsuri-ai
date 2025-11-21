import clsx from 'clsx';
import React from 'react';

type Props = {
  className?: string;
};

const IconSnsKakao: React.FC<Props> = ({ className = '' }) => {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14.0031 2.99878C7.92692 2.99878 3 7.07809 3 12.1023C3 15.2302 4.9072 17.9867 7.80467 19.6288L6.58211 24.4054C6.47208 24.8289 6.92442 25.1613 7.27285 24.9202L12.6216 21.1341C13.0739 21.1797 13.5324 21.2058 13.9969 21.2058C20.0731 21.2058 25 17.1265 25 12.1023C25 7.07809 20.0792 2.99878 14.0031 2.99878Z"
        className={clsx('fill-[black]', className)}
      />
    </svg>
  );
};

export default React.memo(IconSnsKakao);
