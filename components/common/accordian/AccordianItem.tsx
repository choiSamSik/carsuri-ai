'use client';
import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { IconChevronForward } from '../icon';

interface Props {
  title: string;
  content: string;
  open: boolean;
  handleToggle: () => void;
}

const AccordianItem: React.FC<Props> = ({ content, handleToggle, open, title }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<string>('0px');

  useEffect(() => {
    if (ref.current) {
      setHeight(open ? `${ref.current.scrollHeight}px` : '0px');
    }
  }, [open]);

  return (
    <div className="border-b border-solid border-coolgray-10 first-of-type:border-t">
      <div
        className="p-4 grid grid-cols-[1fr,1.5rem] items-center gap-2 cursor-pointer"
        onClick={handleToggle}
      >
        <p
          className={clsx('text-label-md-default', open ? 'text-text-primary' : 'text-text-light')}
        >
          {title}
        </p>
        <div
          className={clsx('transition-all ease-in duration-150', open ? 'rotate-90' : 'rotate-0')}
        >
          <IconChevronForward />
        </div>
      </div>
      <div
        ref={ref}
        className={clsx(
          'overflow-hidden transition-all ease-in duration-150 bg-coolgray-10',
          open && 'max-h-[500px]',
        )}
        style={{ maxHeight: height }}
      >
        <div className="py-6 px-4 text-gray-80 whitespace-pre-line break-words">{content}</div>
      </div>
    </div>
  );
};

export default React.memo(AccordianItem);
