'use client';

import React from 'react';
import clsx from 'clsx';

interface Props {
  data: Array<{
    title: string;
    onClick?: () => void;
  }>;
  className?: string;
}

const ButtonMulti: React.FC<Props> = ({ data, className = '' }) => {
  return (
    <div
      className={clsx(
        'h-[2.5rem] border border-solid border-opacity-black-10 rounded-lg px-2 flex flex-row items-center justify-center gap-[9.5px] w-full',
        className,
      )}
    >
      {data?.map((item, idx) => (
        <React.Fragment key={idx}>
          <div
            className="flex-1 flex flex-row items-center justify-center cursor-pointer rounded p-2 hover:bg-gray-10"
            onClick={item.onClick}
          >
            <p className="text-label-sm-default text-text-lighter text-center">{item.title}</p>
          </div>
          {idx < data.length - 1 && <div className="w-[1px] h-[20px] bg-coolgray-20" />}
        </React.Fragment>
      ))}
    </div>
  );
};

export default React.memo(ButtonMulti);
