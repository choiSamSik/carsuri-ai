import React from 'react';
import './style.scss';
import clsx from 'clsx';

interface Props {
  className?: string;
}

const Divider: React.FC<Props> = ({ className = '' }) => {
  return <div className={clsx('divider', className)} />;
};

export default React.memo(Divider);
