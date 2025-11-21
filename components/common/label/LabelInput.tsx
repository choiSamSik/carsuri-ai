import React from 'react';

interface Props {
  children?: React.ReactNode;
  required?: boolean;
}

const LabelInput: React.FC<Props> = ({ children, required }) => {
  return (
    <label className="text-label-sm-strong text-text-light">
      {children}
      <span className="text-text-accent-dark">{required && '*'}</span>
    </label>
  );
};

export default LabelInput;
