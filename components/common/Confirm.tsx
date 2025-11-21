import React, { type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

const Confirm: React.FC<Props> = ({ children }) => {
  return <div className="confirm">{children}</div>;
};

export default Confirm;
