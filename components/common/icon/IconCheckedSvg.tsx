import clsx from 'clsx';
import React from 'react';

const IconCheckedSvg: React.FC = () => {
  return (
    <div className="w-6 h-6 flex flex-row items-center justify-center">
      <div
        className={clsx(
          'w-[18px] h-[18px] rounded border-2 border-solid flex felx-col items-center justify-center border-primary-default bg-primary-default',
        )}
      >
        <svg
          width="10"
          height="7"
          viewBox="0 0 10 7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_6148_113949)">
            <path
              d="M9.24952 0.369428C8.74887 -0.123957 7.93725 -0.123957 7.43746 0.369428L3.75013 4.0033L2.18754 2.46337C1.6869 1.96998 0.875272 1.96998 0.375483 2.46337C-0.125161 2.95675 -0.125161 3.75661 0.375483 4.24915L2.79156 6.63019C3.08716 6.92151 3.49041 7.03938 3.87486 6.98634C4.18157 6.97203 4.48401 6.84994 4.7181 6.61925L9.24866 2.15437C9.74931 1.66098 9.74931 0.861129 9.24866 0.368586L9.24952 0.369428Z"
              fill="white"
            />
          </g>
          <defs>
            <clipPath id="clip0_6148_113949">
              <rect width="9.625" height="7" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default React.memo(IconCheckedSvg);
