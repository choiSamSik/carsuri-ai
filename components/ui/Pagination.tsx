'use client';

import { usePagination } from '@/hooks/usePagination';
import clsx from 'clsx';
import React, { useMemo } from 'react';
import { IconChevron, IconChevronDouble } from '@/components';

type TPagination = ReturnType<typeof usePagination>;

interface Props extends TPagination {}

const buttonDoubleClassName = 'mobile:sm:hidden w-6 h-6 p-0.5 flex items-center justify-center';
const buttonClassName = 'w-6 h-6 p-0.5 flex items-center justify-center';

const Pagination: React.FC<Props> = ({
  currentPage,
  currentTab,
  isActiveToPrevTab,
  isActiveToNextTab,
  handleFirst,
  handleLast,
  handleNext,
  handlePrev,
  totalPage,
  handleChangePage,
}) => {
  const currentPageArray = useMemo(() => {
    const pagesPerTab = 5;
    const startPage = (currentTab - 1) * pagesPerTab + 1;
    const endPage = Math.min(startPage + pagesPerTab - 1, totalPage);

    return Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);
  }, [currentTab, totalPage]);

  if (totalPage <= 1) {
    return null;
  }

  return (
    <div className="flex gap-x-2">
      <button onClick={handleFirst} className={buttonDoubleClassName}>
        <IconChevronDouble direction="left" disabled={!isActiveToPrevTab} />
      </button>
      <button onClick={handlePrev} className={buttonClassName}>
        <IconChevron direction="left" disabled={!isActiveToPrevTab} />
      </button>

      {currentPageArray.map((page) => (
        <button
          className={clsx(
            'w-6 h-6 flex items-center justify-center rounded-[4px]',
            currentPage === page
              ? 'bg-primary-default text-text-white'
              : 'bg-text-white text-text-lighter',
          )}
          key={page}
          onClick={() => handleChangePage(page)}
        >
          {page}
        </button>
      ))}

      <button onClick={handleNext} className={buttonClassName}>
        <IconChevron direction="right" disabled={!isActiveToNextTab} />
      </button>
      <button onClick={handleLast} className={buttonDoubleClassName}>
        <IconChevronDouble direction="right" disabled={!isActiveToNextTab} />
      </button>
    </div>
  );
};

export default React.memo(Pagination);
