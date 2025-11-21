import React from 'react';

const IconClock: React.FC = () => (
  <svg width={16} height={17} viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx={8} cy={8.95312} r={7} fill="black" fillOpacity={0.15} />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.01686 4.95312C7.45526 4.95312 7 5.40839 7 5.96998V9.02056C7 9.13476 7.01883 9.24457 7.05355 9.34704C7.11085 9.73621 7.39258 10.0733 7.7967 10.1816L10.5459 10.9182C11.0884 11.0636 11.646 10.7417 11.7913 10.1992C11.9367 9.65674 11.6147 9.09916 11.0723 8.95381L9.03372 8.40757V5.96998C9.03372 5.40839 8.57845 4.95312 8.01686 4.95312Z"
      fill="black"
      fillOpacity={0.3}
    />
  </svg>
);

export default React.memo(IconClock);
