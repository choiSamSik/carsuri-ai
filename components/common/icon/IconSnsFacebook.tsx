import clsx from 'clsx';
import React from 'react';

type Props = {
  className?: string;
};

const IconSnsFacebook: React.FC<Props> = ({ className = '' }) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M22.7992 12.0011C22.7992 6.03658 17.9631 1.19995 11.9992 1.19995C6.03534 1.19995 1.19922 6.03658 1.19922 12.0011C1.19922 17.3926 5.14861 21.8608 10.3121 22.6703V15.1232H7.57008V12.0011H10.3121V9.62256C10.3121 6.91659 11.9242 5.42035 14.3911 5.42035C15.5734 5.42035 16.8081 5.63183 16.8081 5.63183V8.29004H15.4461C14.1046 8.29004 13.6863 9.1223 13.6863 9.97729V12.0034H16.6807L16.201 15.1255H13.684V22.6726C18.8476 21.8631 22.7969 17.3948 22.7969 12.0034L22.7992 12.0011Z"
        className={clsx('fill-[white]', className)}
      />
    </svg>
  );
};

export default React.memo(IconSnsFacebook);
