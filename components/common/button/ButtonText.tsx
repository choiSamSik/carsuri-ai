import React, { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  className?: string;
}

const ButtonText: React.FC<Props> = ({ children, className = '', ...props }) => {
  return (
    <button
      className={clsx('text-link-sm-default text-text-lighter underline', className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default ButtonText;
