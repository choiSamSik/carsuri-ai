'use client';

import React, { useState } from 'react';
import AccordianItem from './AccordianItem';

interface Props {
  list: {
    title: string;
    content: string;
  }[];
  className?: string;
}

const AccordianList: React.FC<Props> = ({ list, className = '' }) => {
  const [open, setOpen] = useState(Array(list.length).fill(false));

  const handleOpenAll = () => {
    setOpen(open.fill(true));
  };

  const handleCloseAll = () => {
    setOpen(open.fill(false));
  };

  const handleToggle = (key: number) => {
    setOpen([...open.slice(0, key), !open[key], ...open.slice(key + 1)]);
  };

  return (
    <div className={className}>
      {list
        .filter((e) => e.content)
        .map((el, key) => (
          <AccordianItem
            {...el}
            key={key}
            handleToggle={() => handleToggle(key)}
            open={open[key]}
          />
        ))}
    </div>
  );
};

export default React.memo(AccordianList);
