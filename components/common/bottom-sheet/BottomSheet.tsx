'use client';
import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { Portal } from '@/components';
import { useHistoryStore } from '@/store/history.state';
import { handleBack } from '@/util';

interface Props {
  open: boolean;
  handleToggle: () => void;
  children: React.ReactNode;
  size?: 'full' | 'max';
  isHistory?: Boolean
  className?: string;
  
}

const BottomSheet: React.FC<Props> = ({ open, handleToggle, children, size, isHistory = true, className = '' }) => {
  const { push } = useHistoryStore();
  const bottomSheetRef = useRef<HTMLDivElement | null>(null);
  const handleBubble = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  const preventScroll = (e: TouchEvent) => {
    if (bottomSheetRef.current && bottomSheetRef.current.contains(e.target as Node)) {
      return;
    }
    e.preventDefault();
  };

  useEffect(() => {
    if (open) {
      if(isHistory) push('bs', null, handleToggle);
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      //document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      //document.body.style.top = `-${window.scrollY}px`;
      document.body.addEventListener('touchmove', preventScroll, {
        passive: false,
      });
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      //window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      document.body.removeEventListener('touchmove', preventScroll);
    }

    return () => {
      document.body.removeEventListener('touchmove', preventScroll);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      //document.body.style.top = '';
    };
  }, [open]);

  return (
    <Portal isModalOpen={open}>
      {open && (
        <div className="z-[100] fixed left-0 right-0 bottom-0 top-0 h-dvh overflow-hidden bg-opacity-black-30" />
      )}
      <div
        ref={bottomSheetRef}
        className={clsx(
          'z-[100] fixed left-0 right-0 bottom-0 top-0 h-dvh overflow-hidden flex flex-col items-center justify-center mobile:sm:justify-end',
          'transition-translate transform duration-200 ease-linear',
          open
            ? 'mobile:sm:translate-y-0 opacity-100'
            : 'mobile:sm:translate-y-full opacity-0 pointer-events-none',
        )}
        onClick={handleBack}
      >
        <div
          onClick={handleBubble}
          className={clsx(
            'relative w-[454px] mobile:sm:w-full bg-opacity-white-100 rounded-2xl mobile:sm:rounded-b-none',
            size === 'full' && 'mobile:sm:h-full',
            size === 'max' && 'mobile:sm:h-full mobile:sm:rounded-none',
            className,
          )}
        >
          {children}
        </div>
      </div>
    </Portal>
  );
};

export default BottomSheet;
